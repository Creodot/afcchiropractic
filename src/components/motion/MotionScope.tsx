"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const MOTION_SELECTOR =
  "[data-reveal],[data-reveal-stagger],[data-split],[data-draw],[data-hero],[data-clip],[data-scrub-words],[data-count]";

/** React tags every DOM node it has hydrated with a `__reactFiber$…` key. */
const isHydrated = (el: Element) =>
  Object.keys(el).some((k) => k.startsWith("__reactFiber$"));

/**
 * Declarative scroll motion. Mark up server-rendered HTML with data attributes:
 *  data-reveal                fade + rise when scrolled into view
 *  data-reveal-stagger        same, staggered across direct children
 *  data-split / ="load"       masked line-by-line headline reveal (on scroll / on load)
 *  data-clip                  image wipe-in (child <img> scales down as it reveals)
 *  data-scrub-words           words brighten one by one as you scroll through
 *  data-count="35"            number counts up
 */
export function MotionScope({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  // The root template only remounts when the top-level segment changes (/services → /about), not between
  // /services and /services/[slug], so re-run the setup for every new page.
  const pathname = usePathname();

  useGSAP(
    (_ctx, contextSafe) => {
      let mm: gsap.MatchMedia | undefined;
      let frame = 0;
      let tries = 0;

      // On first load React may hydrate the page's Suspense boundary *after* this layout effect runs.
      // SplitText rewrites DOM, so mutating not-yet-hydrated nodes causes a hydration mismatch.
      // Wait (a few frames at most) until React has claimed every animated element.
      const waitForHydration = () => {
        const targets = root.current?.querySelectorAll(MOTION_SELECTOR) ?? [];
        const ready = Array.from(targets).every(isHydrated);
        if (ready) setup();
        // Still not hydrated after ~3s: show everything statically rather than rewrite unhydrated DOM.
        else if (++tries > 180) document.documentElement.classList.add("motion-off");
        else frame = requestAnimationFrame(waitForHydration);
      };

      const setup = contextSafe!(() => {
        const q = gsap.utils.selector(root);
        mm = gsap.matchMedia();

        try {
          mm.add(
          {
            motion: "(prefers-reduced-motion: no-preference)",
            reduce: "(prefers-reduced-motion: reduce)",
          },
          (ctx) => {
            const { motion } = ctx.conditions as Record<string, boolean>;

            if (!motion) {
              gsap.set(q("[data-reveal], [data-reveal-stagger] > *"), {
                opacity: 1,
              });
              gsap.set(q("[data-hero] [data-w], [data-hero] [data-pop]"), { y: 0, yPercent: 0, scale: 1 });
              return;
            }

            q("[data-reveal]").forEach((el: HTMLElement) => {
              gsap.fromTo(
                el,
                { opacity: 0, y: 36 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 1.1,
                  ease: "expo.out",
                  delay: Number(el.dataset.delay ?? 0),
                  // Delayed reveals are part of an on-load sequence, so they fire as soon as any of them is on screen.
                  scrollTrigger: { trigger: el, start: el.dataset.delay ? "top bottom" : "top 90%", once: true },
                },
              );
            });

            q("[data-reveal-stagger]").forEach((el: HTMLElement) => {
              gsap.fromTo(
                el.children,
                { opacity: 0, y: 40 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 1,
                  ease: "expo.out",
                  stagger: 0.08,
                  scrollTrigger: { trigger: el, start: "top 88%", once: true },
                },
              );
            });

            // Hero: words rise out of their masks, inline photos pop in.
          q("[data-hero]").forEach((el: HTMLElement) => {
            const tl = gsap.timeline({ delay: 0.1 });
            tl.fromTo(el.querySelectorAll("[data-w]"), { y: 0, yPercent: 115 }, { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.055 });
            tl.fromTo(
              el.querySelectorAll("[data-pop]"),
              { scale: 0, rotate: -12 },
              { scale: 1, rotate: 0, duration: 0.9, ease: "back.out(1.8)", stagger: 0.12 },
              0.35,
            );
          });

          // Line art: trace each stroke in.
          (q("[data-draw]") as unknown as SVGSVGElement[]).forEach((svg) => {
            const shapes = Array.from(svg.querySelectorAll<SVGGeometryElement>(":is(path, line, circle, rect, polyline):not([data-loop], [data-loop] *)"));
            shapes.forEach((sh) => {
              const len = Math.ceil(sh.getTotalLength?.() ?? 0);
              if (len) gsap.set(sh, { strokeDasharray: len, strokeDashoffset: len });
            });
            gsap.to(shapes, {
              strokeDashoffset: 0,
              duration: 1.6,
              ease: "power2.inOut",
              stagger: { amount: 0.6 },
              scrollTrigger: { trigger: svg, start: "top 90%", once: true },
              onComplete: () => gsap.set(shapes, { clearProps: "strokeDasharray,strokeDashoffset" }),
            });
          });

          q("[data-split]").forEach((el: HTMLElement) => {
              const onLoad = el.dataset.split === "load";
              SplitText.create(el, {
                type: "lines",
                mask: "lines",
                autoSplit: true,
                linesClass: "split-line",
                onSplit(self) {
                  return gsap.from(self.lines, {
                    yPercent: 110,
                    duration: 1.25,
                    ease: "expo.out",
                    stagger: 0.09,
                    delay: onLoad ? 0.15 : 0,
                    scrollTrigger: onLoad
                      ? undefined
                      : { trigger: el, start: "top 88%", once: true },
                  });
                },
              });
            });

            q("[data-clip]").forEach((el: HTMLElement) => {
              const img = el.querySelector("img");
              const onLoad = el.dataset.clip === "load";
              const tl = gsap.timeline({
                scrollTrigger: onLoad
                  ? undefined
                  : { trigger: el, start: "top 85%", once: true },
                delay: onLoad ? 0.35 : 0,
              });
              tl.fromTo(
                el,
                { clipPath: "inset(100% 0% 0% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 1.4,
                  ease: "expo.inOut",
                },
              );
              if (img)
                tl.fromTo(
                  img,
                  { scale: 1.3 },
                  { scale: 1, duration: 1.8, ease: "expo.out" },
                  0.1,
                );
            });

            q("[data-scrub-words]").forEach((el: HTMLElement) => {
              const split = SplitText.create(el, { type: "words" });
              gsap.fromTo(
                split.words,
                { opacity: 0.5 },
                {
                  opacity: 1,
                  stagger: 0.1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: el,
                    start: "top 80%",
                    end: "bottom 45%",
                    scrub: true,
                  },
                },
              );
            });

            q("[data-count]").forEach((el: HTMLElement) => {
              const end = Number(el.dataset.count);
              const obj = { v: 0 };
              gsap.to(obj, {
                v: end,
                duration: 1.8,
                ease: "expo.out",
                scrollTrigger: { trigger: el, start: "top 92%", once: true },
                onUpdate: () => {
                  el.textContent = Math.round(obj.v).toString();
                },
              });
            });
          },
        );
          document.documentElement.classList.add("motion-ok");
        } catch (err) {
          // A half-built animation can leave content at opacity 0: undo it and fall back to static content.
          console.error("[motion]", err);
          mm.revert();
          document.documentElement.classList.add("motion-off");
        }
      });

      waitForHydration();

      // Images loading late shift layout; recompute once everything settles.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      return () => {
        cancelAnimationFrame(frame);
        mm?.revert();
        window.removeEventListener("load", refresh);
      };
    },
    { scope: root, dependencies: [pathname], revertOnUpdate: true },
  );

  return <div ref={root}>{children}</div>;
}
