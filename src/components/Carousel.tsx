"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

/** Native scroll-snap row with prev/next arrows. `header` sits left of the arrows. */
export function Carousel({ header, children, label }: { header: ReactNode; children: ReactNode; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 0) * (window.innerWidth > 1024 ? 2 : 1), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <div>
      <div className="container-x flex items-end justify-between gap-6">
        {header}
        <div className="hidden shrink-0 gap-2 sm:flex">
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => go(d)}
              aria-label={d < 0 ? "Previous" : "Next"}
              className="grid size-10 place-items-center rounded-full border border-ink/10 bg-white text-ink-soft transition-colors hover:border-ink/30 hover:text-ink"
            >
              {d < 0 ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={track}
        role="region"
        aria-label={label}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory overflow-x-auto scroll-px-5 px-5 md:scroll-px-8 md:px-8 xl:scroll-px-[max(3rem,calc((100vw-1440px)/2+3rem))] xl:px-[max(3rem,calc((100vw-1440px)/2+3rem))] lg:mt-14"
      >
        {children}
      </div>
    </div>
  );
}
