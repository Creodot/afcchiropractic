"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const MOTION_SELECTOR =
  "[data-reveal],[data-reveal-stagger],[data-split],[data-draw],[data-hero],[data-clip],[data-parallax],[data-scrub-words],[data-count],[data-progress],[data-hscroll]";

/** React tags every DOM node it has hydrated with a `__reactFiber$…` key. */
const isHydrated = (el: Element) =>
  Object.keys(el).some((k) => k.startsWith("__reactFiber$"));

/**
 * Declarative scroll motion. Mark up server-rendered HTML with data attributes:
 *  data-reveal                fade + rise when scrolled into view
 *  data-reveal-stagger        same, staggered across direct children
 *  data-split / ="load"       masked line-by-line headline reveal (on scroll / on load)
 *  data-clip                  image wipe-in (child <img> scales down as it reveals)
 *  data-parallax="0.15"       scrubbed vertical drift (fraction of element height)
 *  data-scrub-words           words brighten one by one as you scroll through
 *  data-count="35"            number counts up
 *  data-hscroll               desktop: pin section and scroll [data-hscroll-track] sideways
 *  data-progress              scaleY fill tied to parent [data-progress-root]
 */
export function MotionScope({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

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
        if (ready || ++tries > 180) setup();
        else frame = requestAnimationFrame(waitForHydration);
      };

      const setup = contextSafe!(() => {
        const q = gsap.utils.selector(root);
        mm = gsap.matchMedia();

        mm.add(
          {
            motion: "(prefers-reduced-motion: no-preference)",
            reduce: "(prefers-reduced-motion: reduce)",
            desktop: "(min-width: 1024px)",
          },
          (ctx) => {
            const { motion, desktop } = ctx.conditions as Record<
              string,
              boolean
            >;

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
                  scrollTrigger: { trigger: el, start: "top 90%", once: true },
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
            const shapes = Array.from(svg.querySelectorAll<SVGGeometryElement>("path, line, circle, rect, polyline"));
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

            q("[data-parallax]").forEach((el: HTMLElement) => {
              const amt = Number(el.dataset.parallax || 0.15);
              gsap.fromTo(
                el,
                { yPercent: -amt * 50 },
                {
                  yPercent: amt * 50,
                  ease: "none",
                  scrollTrigger: {
                    trigger: el.parentElement ?? el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                  },
                },
              );
            });

            q("[data-scrub-words]").forEach((el: HTMLElement) => {
              const split = SplitText.create(el, { type: "words" });
              gsap.fromTo(
                split.words,
                { opacity: 0.14 },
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

            q("[data-progress]").forEach((el: HTMLElement) => {
              const rootEl =
                el.closest("[data-progress-root]") ?? el.parentElement;
              gsap.fromTo(
                el,
                { scaleY: 0 },
                {
                  scaleY: 1,
                  ease: "none",
                  transformOrigin: "top center",
                  scrollTrigger: {
                    trigger: rootEl,
                    start: "top 60%",
                    end: "bottom 70%",
                    scrub: true,
                  },
                },
              );
            });

            if (desktop) {
              q("[data-hscroll]").forEach((section: HTMLElement) => {
                const track = section.querySelector<HTMLElement>(
                  "[data-hscroll-track]",
                );
                if (!track) return;
                const distance = () => track.scrollWidth - section.clientWidth;
                gsap.to(track, {
                  x: () => -distance(),
                  ease: "none",
                  scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: () => `+=${distance()}`,
                    pin: true,
                    scrub: 0.8,
                    invalidateOnRefresh: true,
                    anticipatePin: 1,
                  },
                });
              });
            }
          },
        );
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
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
