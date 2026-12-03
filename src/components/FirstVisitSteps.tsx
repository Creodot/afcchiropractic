"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { firstVisit } from "@/lib/site";

export function FirstVisitSteps() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(items.current.findIndex((el) => el === e.target));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const last = firstVisit.length - 1;

  return (
    <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-16">
      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-[calc(var(--header-h)+2rem)] aspect-[4/5] max-h-[calc(100svh-var(--header-h)-4rem)] w-full overflow-hidden rounded-[var(--radius-xl2)] bg-sand">
          {firstVisit.map((step, i) => (
            <Image
              key={step.title}
              src={step.image}
              alt=""
              fill
              sizes="(min-width:1024px) 45vw, 0px"
              className={clsx(
                "object-cover transition-[opacity,transform] duration-700 ease-out",
                i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
              )}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/60 to-transparent p-6 pt-16 text-white">
            <span className="font-mono text-[12px] tracking-[0.12em]">
              STEP {String(active + 1).padStart(2, "0")} / {String(firstVisit.length).padStart(2, "0")}
            </span>
            <span className="text-[15px] font-medium">{firstVisit[active].title}</span>
          </div>
        </div>
      </div>

      <ol className="relative lg:col-span-6 lg:py-[12vh]">
        <span aria-hidden className="absolute top-2 bottom-2 left-[15px] w-0.5 bg-line" />
        <span
          aria-hidden
          style={{ transform: `scaleY(${active / last})` }}
          className="absolute top-2 bottom-2 left-[15px] hidden w-0.5 origin-top bg-red transition-transform duration-700 ease-out lg:block"
        />
        {firstVisit.map((step, i) => {
          const on = i <= active;
          return (
            <li
              key={step.title}
              ref={(el) => {
                items.current[i] = el;
              }}
              className="relative pb-12 pl-14 last:pb-0 lg:pb-[14vh]"
            >
              <span
                aria-hidden
                className={clsx(
                  "absolute top-0 left-0 grid size-8 place-items-center rounded-full border-2 font-mono text-[11px] transition-colors duration-500",
                  on ? "border-red bg-red text-white" : "border-line bg-white text-muted",
                  "max-lg:border-red max-lg:bg-red max-lg:text-white",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className={clsx("transition-opacity duration-500 lg:pt-0.5", i === active ? "lg:opacity-100" : "lg:opacity-35")}>
                <h3 className="text-[1.5rem] font-medium leading-tight tracking-[-0.025em] lg:text-[2rem]">{step.title}</h3>
                <p className="mt-3 max-w-md text-[16px] leading-relaxed text-muted lg:text-[17px]">{step.body}</p>
                <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-[20px] bg-sand lg:hidden">
                  <Image src={step.image} alt="" fill sizes="100vw" className="object-cover" />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
