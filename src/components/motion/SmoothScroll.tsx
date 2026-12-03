"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), touchMultiplier: 1.2, allowNestedScroll: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth in-page anchor links
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      if (!a) return;
      const id = a.getAttribute("href")?.slice(1);
      let target: HTMLElement | null = null;
      try {
        target = id ? document.getElementById(decodeURIComponent(id)) : null;
      } catch {
        return; // malformed escape: let the browser handle it
      }
      if (!target) return;
      e.preventDefault();
      lenis?.scrollTo(target); // Lenis applies the root scroll-padding-top (header height)
      // Keep the URL in step, as a native jump would, without stacking duplicate history entries.
      if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
      // Move keyboard focus too, as a native anchor jump would (the skip link relies on this).
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  useEffect(() => {
    // Next has already scrolled for this navigation (top on a new page, the saved position on Back/Forward):
    // sync Lenis to it rather than forcing the top, so restoration isn't undone.
    lenis?.scrollTo(window.scrollY, { immediate: true, force: true });
    // Let the new route paint, then recompute trigger positions.
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
