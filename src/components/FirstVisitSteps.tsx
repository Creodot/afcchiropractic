"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { firstVisit } from "@/lib/site";

/** The first-visit timeline: each step lights up, and the red line fills, as it reaches the middle of the screen. */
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
    <ol className="relative lg:py-[10vh]">
      <span aria-hidden className="absolute top-2 bottom-2 left-[15px] w-0.5 bg-line" />
      <span
        aria-hidden
        style={{ transform: `scaleY(${active / last})` }}
        className="absolute top-2 bottom-2 left-[15px] hidden w-0.5 origin-top bg-red transition-transform duration-700 ease-out lg:block"
      />
      {firstVisit.map((step, i) => (
        <li
          key={step.title}
          ref={(el) => {
            items.current[i] = el;
          }}
          className="relative pb-10 pl-14 last:pb-0 lg:pb-[12vh]"
        >
          <span
            aria-hidden
            className={clsx(
              "absolute top-0 left-0 grid size-8 place-items-center rounded-full border-2 font-mono text-[11px] transition-colors duration-500",
              i <= active ? "border-red bg-red text-white" : "border-line bg-white text-muted",
              "max-lg:border-red max-lg:bg-red max-lg:text-white",
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="lg:pt-0.5">
            {/* Emphasis comes from the title colour and the dot, so every step stays readable (WCAG 1.4.3). */}
            <h3
              className={clsx(
                "text-[1.4rem] font-medium leading-tight tracking-[-0.025em] transition-colors duration-500 lg:text-[1.75rem]",
                i !== active && "lg:text-muted",
              )}
            >
              {step.title}
            </h3>
            <p className="mt-2.5 max-w-md text-[15.5px] leading-relaxed text-muted lg:text-[16.5px]">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
