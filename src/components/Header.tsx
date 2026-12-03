"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { ChevronRight, Menu, Phone, X } from "lucide-react";
import { Logo } from "./ui";
import { nav, site } from "@/lib/site";
import { getLenis } from "./motion/SmoothScroll";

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
      <header className="fixed inset-x-0 top-0 z-50 bg-white">
        <div className="container-x grid h-[var(--header-h)] grid-cols-[1fr_auto] items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center gap-2 justify-self-start">
            {path !== "/book" && (
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label="Open menu"
                className="-ml-2 grid size-10 place-items-center text-ink lg:hidden"
              >
                <Menu className="size-6" />
              </button>
            )}
            <Link href="/" aria-label="AFC Physical Medicine & Chiropractic — home">
              <Logo mark />
            </Link>
          </div>

          {path === "/book" ? (
            <Link href="/" aria-label="Close booking" className="grid size-10 place-items-center justify-self-end text-ink hover:text-red lg:col-start-3">
              <X className="size-5" />
            </Link>
          ) : (
            <>
              <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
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

              <div className="flex items-center justify-self-end gap-6">
                <a href={`tel:${site.phones.newPatients.tel}`} className="hidden text-[14px] text-ink hover:text-red lg:inline">
                  {site.phones.newPatients.label}
                </a>
                <Link
                  href="/book"
                  className="hidden h-9 items-center gap-1 rounded-full bg-red pl-4 pr-3 text-[14px] font-medium text-white transition-colors hover:bg-red-deep lg:inline-flex"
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
              </div>
            </>
          )}
        </div>
      </header>

      <div
        aria-hidden
        onClick={close}
        className={clsx(
          "fixed inset-0 z-[55] bg-ink/30 transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={clsx(
          "fixed inset-y-0 left-0 z-[60] flex w-[78%] max-w-xs flex-col overflow-y-auto border-r border-line bg-white px-6 pb-8 transition-[transform,visibility] duration-300 ease-out lg:hidden",
          open ? "visible translate-x-0" : "invisible -translate-x-full",
        )}
      >
        <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between">
          <Link href="/" onClick={close} aria-label="Home">
            <Logo mark />
          </Link>
          <button type="button" onClick={close} aria-label="Close menu" className="-mr-2 grid size-10 place-items-center text-ink">
            <X className="size-5" />
          </button>
        </div>
        <ul className="mt-6 space-y-3 text-[17px]">
          {[{ label: "Home", href: "/" }, ...nav].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={close}
                className={isActive(item.href) ? "text-ink" : "text-muted hover:text-ink"}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-10 space-y-3 text-[17px]">
          <li>
            <Link href="/book" onClick={close} className="text-red">
              Book an appointment
            </Link>
          </li>
          <li>
            <a href={`tel:${site.phones.newPatients.tel}`} className="text-muted hover:text-ink">
              New patients {site.phones.newPatients.label}
            </a>
          </li>
          <li>
            <a href={`tel:${site.phones.existingPatients.tel}`} className="text-muted hover:text-ink">
              Existing patients {site.phones.existingPatients.label}
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
