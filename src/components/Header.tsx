"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { ArrowUpRight, CalendarCheck, ChevronRight, Menu, Phone, X } from "lucide-react";
import { Logo } from "./ui";
import { nav, site } from "@/lib/site";
import { locations } from "@/lib/locations";
import { getLenis } from "./motion/SmoothScroll";

const hints: Record<string, string> = {
  "/services": "Chiropractic, rehab and medical care",
  "/conditions": "Back, neck, sciatica, headaches and more",
  "/locations": `${locations.length} clinics across the Valley`,
  "/team": "30+ chiropractors and medical providers",
  "/insurance": "Most plans, HSA and FSA accepted",
  "/about": `Integrated care since ${site.foundingYear}`,
};

export function Header() {
  const pathname = usePathname();
  const path = pathname.replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);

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
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  const isActive = (href: string) => path === href || path.startsWith(href + "/");

  return (
    <>
      <header className="fixed inset-x-3 top-3 z-50 lg:top-[18px]">
        <div className="mx-auto flex h-[58px] max-w-[1040px] items-center justify-between gap-6 rounded-full border border-ink/[0.08] bg-white/90 pr-[7px] pl-2.5 shadow-[0_12px_40px_-12px_rgba(12,12,13,0.25)] backdrop-blur-md lg:h-[60px] lg:pr-2.5 lg:pl-[22px]">
          <div className="flex items-center gap-1">
            {path !== "/book" && (
              <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="grid size-11 place-items-center text-ink lg:hidden"
              >
                {open ? <X className="size-6" /> : <Menu className="size-6" />}
              </button>
            )}
            <Link href="/" aria-label="AFC Physical Medicine & Chiropractic — home">
              <Logo mark />
            </Link>
          </div>

          {path === "/book" ? (
            <Link href="/" aria-label="Close booking" className="grid size-11 place-items-center text-ink hover:text-red">
              <X className="size-5" />
            </Link>
          ) : (
            <>
              <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-7">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={clsx("text-[14px] transition-colors", isActive(item.href) ? "text-ink" : "text-muted hover:text-ink")}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <Link
                href="/book"
                className="hidden h-10 items-center gap-1 rounded-full bg-red pr-3.5 pl-[18px] text-[14px] font-medium text-white transition-colors hover:bg-red-deep lg:inline-flex"
              >
                Book an appointment <ChevronRight className="size-4" />
              </Link>
              <a
                href={`tel:${site.phones.newPatients.tel}`}
                aria-label={`Call ${site.phones.newPatients.label}`}
                className="grid size-11 place-items-center rounded-full bg-red text-white transition-colors hover:bg-red-deep lg:hidden"
              >
                <Phone className="size-5" />
              </a>
            </>
          )}
        </div>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={clsx(
          "fixed inset-0 z-40 flex flex-col bg-white pt-[var(--header-h)] transition-[opacity,visibility] duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="container-x min-h-0 flex-1 overflow-y-auto">
          <ul className="divide-y divide-line border-y border-line">
            {nav.map((item, i) => (
              <li
                key={item.href}
                style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }}
                className={clsx("transition-[opacity,transform] duration-500 ease-out", open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")}
              >
                <Link href={item.href} onClick={close} className="group flex items-center justify-between gap-4 py-4">
                  <span>
                    <span className={clsx("block text-[1.65rem] leading-tight tracking-[-0.03em]", isActive(item.href) ? "text-red" : "text-ink")}>
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-muted">{hints[item.href]}</span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-faint transition-transform group-active:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className={clsx(
            "container-x shrink-0 space-y-2.5 border-t border-line pt-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] transition-[opacity,transform] delay-200 duration-500 ease-out",
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <Link href="/book" onClick={close} className="flex h-14 items-center justify-center gap-2 rounded-full bg-red text-[16px] font-medium text-white active:bg-red-deep">
            <CalendarCheck className="size-5" /> Book an appointment
          </Link>
          <div className="divide-y divide-line rounded-2xl border border-line">
            {[
              { who: "New patients", phone: site.phones.newPatients },
              { who: "Existing patients", phone: site.phones.existingPatients },
            ].map(({ who, phone }) => (
              <a key={phone.tel} href={`tel:${phone.tel}`} className="flex items-center gap-3 px-4 py-3 active:bg-bone-2">
                <Phone className="size-4 text-red" />
                <span className="flex-1 text-[14px] text-muted">{who}</span>
                <span className="text-[15px] font-medium">{phone.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
