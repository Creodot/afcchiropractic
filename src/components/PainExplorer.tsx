"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, Check, Move3d } from "lucide-react";
import { conditions } from "@/lib/conditions";
import { SkeletonCanvas } from "./skeleton/SkeletonCanvas";

const order = ["headaches", "neck-pain", "whiplash", "shoulder-pain", "back-pain", "sciatica", "hip-pain", "knee-pain"];
const list = order.map((slug) => conditions.find((c) => c.slug === slug)).filter((c) => c !== undefined);

const area: Record<string, string> = {
  headaches: "Head",
  "neck-pain": "Neck",
  whiplash: "Neck · upper back",
  "shoulder-pain": "Shoulder",
  "back-pain": "Lower back",
  sciatica: "Lower back · leg",
  "hip-pain": "Hip",
  "knee-pain": "Knee",
};

export function PainExplorer() {
  const [active, setActive] = useState<string | null>(null);
  const touched = useRef(false);
  const root = useRef<HTMLDivElement>(null);

  // When the section first comes into view, start on the full body, then fly to the lower back.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !touched.current) {
          timer = window.setTimeout(() => !touched.current && setActive("back-pain"), 1400);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const pick = (slug: string | null) => {
    touched.current = true;
    setActive(slug);
  };
  const c = list.find((x) => x.slug === active);

  return (
    <div ref={root} className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-12">
      {/* Intro — sits above the list on desktop, above the stage on mobile */}
      <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
        <p className="flex items-baseline gap-3 text-[15px] text-ink-soft">
          <span className="font-mono text-[12px] text-faint">01</span> Assess
        </p>
        <h2 className="display mt-4 text-[2rem] lg:text-[2.75rem]">
          Where does it hurt? <em className="block">Pick an area, or tap a bone.</em>
        </h2>
        <p className="mt-4 max-w-md text-[16px] leading-relaxed text-ink-soft">
          Pain is rarely only where you feel it. Show us where it hurts, and our chiropractors and medical providers work
          out what’s actually driving it.
        </p>
      </div>

      {/* 3D stage */}
      <div className="stage relative h-[440px] sm:h-[560px] lg:sticky lg:top-[calc(var(--header-h)+1rem)] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:h-[min(calc(100svh-var(--header-h)-2rem),820px)]">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 [background-image:radial-gradient(circle,rgba(12,12,13,0.12)_1px,transparent_1.2px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]"
        />
        <SkeletonCanvas active={active} onPick={pick} className="absolute inset-0" />
        <div className="pointer-events-none absolute inset-x-4 top-4 flex items-start justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted sm:inset-x-6 sm:top-6">
          <span>{c ? c.name : "Full skeleton"}</span>
          <span className="flex items-center gap-1.5">
            <Move3d className="size-3.5" /> Drag · tap a bone
          </span>
        </div>
        <a
          href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html"
          target="_blank"
          rel="noopener"
          className="absolute bottom-5 right-4 max-w-[55%] text-right font-mono text-[9px] leading-snug text-muted hover:text-ink sm:bottom-6 sm:right-6 sm:max-w-[60%] sm:text-[9.5px]"
        >
          <span className="sm:hidden">BodyParts3D © DBCLS · CC BY 4.0</span>
          <span className="hidden sm:inline">
            BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.
            Simplified for the web.
          </span>
        </a>
        {active && (
          <button
            type="button"
            onClick={() => pick(null)}
            className="absolute bottom-4 left-4 rounded-full border border-line bg-white/90 px-3 py-1.5 text-[12px] text-ink-soft backdrop-blur hover:text-ink sm:bottom-6 sm:left-6"
          >
            Reset view
          </button>
        )}
      </div>

      {/* Mobile chips */}
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:hidden">
        {list.map((x) => (
          <button
            key={x.slug}
            type="button"
            onClick={() => pick(x.slug)}
            className={clsx(
              "shrink-0 rounded-full border px-3.5 py-2 text-[13px] transition-colors",
              x.slug === active ? "border-red bg-red text-white" : "border-line bg-white text-ink-soft",
            )}
          >
            {area[x.slug]}
          </button>
        ))}
      </div>

      {/* List / detail */}
      <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2">
        <ul className="hidden divide-y divide-line border-y border-line lg:block">
          {list.map((x, i) => {
            const on = x.slug === active;
            return (
              <li key={x.slug}>
                <button
                  type="button"
                  onClick={() => pick(x.slug)}
                  onMouseEnter={() => touched.current && pick(x.slug)}
                  aria-expanded={on}
                  className="group flex w-full items-center gap-4 py-3 text-left"
                >
                  <span className={clsx("font-mono text-[11px]", on ? "text-red" : "text-faint")}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={clsx("flex-1 text-[19px] tracking-[-0.02em] transition-colors", on ? "text-red" : "text-ink group-hover:text-red")}>
                    {x.name}
                  </span>
                  <span className="text-[13px] text-muted">{area[x.slug]}</span>
                </button>
                <div className={clsx("grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)]", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="overflow-hidden">
                    <Detail slug={x.slug} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Mobile detail */}
        <div className="lg:hidden">{c ? <Detail slug={c.slug} card /> : <p className="text-[15px] text-muted">Tap an area on the skeleton or above to see how we help.</p>}</div>
      </div>
    </div>
  );
}

function Detail({ slug, card }: { slug: string; card?: boolean }) {
  const c = conditions.find((x) => x.slug === slug)!;
  return (
    <div className={card ? "ui-card p-5" : "pb-5 pl-[2.1rem]"}>
      {card && <h3 className="mb-2 text-2xl font-medium tracking-[-0.03em]">{c.name}</h3>}
      <p className="text-[15px] leading-relaxed text-ink-soft">{c.summary}</p>
      <ul className="mt-3 grid gap-1.5 text-[14px] sm:grid-cols-2">
        {c.symptoms.slice(0, 4).map((s) => (
          <li key={s} className="flex items-start gap-2 text-ink-soft">
            <Check className="mt-0.5 size-3.5 shrink-0 text-red" /> {s}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <Link
          href="/book"
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-red px-4 text-[14px] font-medium text-white hover:bg-red-deep"
        >
          Book for {c.name.toLowerCase()} <ArrowRight className="size-3.5" />
        </Link>
        <Link href={`/conditions/${c.slug}`} className="text-[14px] text-ink-soft hover:text-red">
          How we treat it →
        </Link>
      </div>
    </div>
  );
}
