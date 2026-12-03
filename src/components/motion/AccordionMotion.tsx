"use client";

import { useEffect } from "react";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Animates every `details[data-accordion]` open and closed (height + fade) instead of snapping. */
export function AccordionMotion() {
  useEffect(() => {
    const running = new WeakMap<HTMLDetailsElement, Animation>();

    const onClick = (e: MouseEvent) => {
      const summary = e.target instanceof Element ? e.target.closest("summary") : null;
      const details = summary?.parentElement;
      if (!summary || !(details instanceof HTMLDetailsElement) || !details.matches("[data-accordion]")) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();

      const from = details.offsetHeight;
      running.get(details)?.cancel();
      const closing = details.open && !details.hasAttribute("data-closing");
      details.toggleAttribute("data-closing", closing);
      details.open = true;
      const to = closing ? summary.offsetHeight : details.offsetHeight;

      details.style.overflow = "hidden";
      const anim = details.animate({ height: [`${from}px`, `${to}px`] }, { duration: closing ? 380 : 520, easing: EASE });
      running.set(details, anim);
      anim.onfinish = () => {
        if (closing) details.open = false;
        details.removeAttribute("data-closing");
        details.style.overflow = "";
        running.delete(details);
      };
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
