"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { gsap } from "gsap";
import { Phone, X } from "lucide-react";
import { Logo, Button } from "./ui";
import { nav, site } from "@/lib/site";
import { locations } from "@/lib/locations";
import { getLenis } from "./motion/SmoothScroll";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (Math.abs(y - last) > 6) setHidden(y > last && y > 240);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes (React-recommended "adjust state during render").
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const lenis = getLenis();
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) lenis?.stop();
    else lenis?.start();
    if (open && menuRef.current) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduce) {
        gsap.fromTo(
          menuRef.current.querySelectorAll("[data-menu-item]"),
          { yPercent: 110 },
          { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.045, delay: 0.1 },
        );
      }
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[var(--ease-out-expo)]",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          scrolled && !open ? "border-b border-ink/[0.06] bg-white/75 backdrop-blur-xl backdrop-saturate-150" : "border-b border-transparent",
        )}
      >
        <div className="container-x grid h-[var(--header-h)] grid-cols-[1fr_auto] items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" aria-label="AFC Physical Medicine & Chiropractic — home" className="relative z-10 justify-self-start">
            <Logo />
          </Link>

          {pathname.replace(/\/$/, "") === "/book" ? (
            <Link
              href="/"
              aria-label="Close booking"
              className="relative z-10 grid size-10 place-items-center justify-self-end rounded-full border border-ink/10 bg-white text-ink transition-colors hover:text-red lg:col-start-3"
            >
              <X className="size-[18px]" />
            </Link>
          ) : (
            <>
              <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
                {nav.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(item.href + "/");
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={clsx(
                        "relative px-3 py-2 text-[14px] transition-colors",
                        active ? "text-ink" : "text-muted hover:text-ink",
                      )}
                    >
                      {item.label}
                      {active && <span className="absolute inset-x-3 -bottom-px h-px bg-red" />}
                    </Link>
                  );
                })}
              </nav>

              <div className="relative z-10 flex items-center justify-self-end gap-2 lg:gap-5">
                <a
                  href={`tel:${site.phones.newPatients.tel}`}
                  className="hidden text-[14px] text-muted transition-colors hover:text-ink lg:inline"
                >
                  {site.phones.newPatients.label}
                </a>
                <Button href="/book" className="hidden lg:inline-flex">
                  Book an appointment
                </Button>
                <a
                  href={`tel:${site.phones.newPatients.tel}`}
                  aria-label={`Call ${site.phones.newPatients.label}`}
                  className="grid size-10 place-items-center rounded-full border border-ink/10 bg-white text-ink lg:hidden"
                >
                  <Phone className="size-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setOpen((o) => !o)}
                  aria-expanded={open}
                  aria-controls="mobile-menu"
                  aria-label={open ? "Close menu" : "Open menu"}
                  className="grid size-10 place-items-center rounded-full bg-ink text-white lg:hidden"
                >
                  {open ? (
                    <X className="size-[18px]" />
                  ) : (
                    <span className="flex w-4 flex-col gap-[5px]">
                      <span className="h-[1.5px] w-full bg-current" />
                      <span className="h-[1.5px] w-full bg-current" />
                    </span>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={clsx(
          "fixed inset-0 z-40 flex flex-col bg-white transition-[clip-path] duration-700 ease-[var(--ease-out-expo)] lg:hidden",
          open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <div className="container-x flex flex-1 flex-col overflow-y-auto pt-[calc(var(--header-h)+1.5rem)] pb-8">
          <ul className="divide-y divide-line border-y border-line">
            {[{ label: "Home", href: "/" }, ...nav].map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <Link
                  data-menu-item
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-3.5 text-[1.75rem] font-medium tracking-[-0.03em]"
                >
                  {item.label}
                  <span className="font-mono text-xs text-faint">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[13px] text-muted">Clinics</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {locations.map((l) => (
              <Link
                key={l.slug}
                href={`/locations/${l.slug}`}
                onClick={() => setOpen(false)}
                className="rounded-full border border-line px-3 py-1.5 text-[13px] text-ink-soft"
              >
                {l.name}
              </Link>
            ))}
          </div>
          <div className="mt-auto space-y-3 pt-10">
            <Button href="/book" size="lg" className="w-full" onClick={() => setOpen(false)}>
              Book an appointment
            </Button>
            <p className="text-center text-sm text-muted">
              Existing patients:{" "}
              <a className="text-ink underline-offset-4 hover:underline" href={`tel:${site.phones.existingPatients.tel}`}>
                {site.phones.existingPatients.label}
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
