"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { CalendarCheck, Phone } from "lucide-react";
import { site } from "@/lib/site";

/** Thumb-reach booking bar for phones. Appears after the hero, hides on the booking page itself. */
export function MobileBookBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.replace(/\/$/, "") === "/book") return null;

  return (
    <div
      inert={!show}
      className={clsx(
        "fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-500 ease-[var(--ease-out-expo)] lg:hidden",
        show ? "translate-y-0" : "translate-y-[130%]",
      )}
    >
      <div className="flex items-center gap-2 rounded-full border border-ink/[0.07] bg-white/80 p-1.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.3)] backdrop-blur-xl">
        <Link
          href="/book"
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-red text-[15px] font-medium text-white active:scale-[0.98]"
        >
          <CalendarCheck className="size-[18px]" /> Book an appointment
        </Link>
        <a
          href={`tel:${site.phones.newPatients.tel}`}
          aria-label={`Call ${site.phones.newPatients.label}`}
          className="grid size-12 place-items-center rounded-full bg-bone-2 text-ink"
        >
          <Phone className="size-[18px]" />
        </a>
      </div>
    </div>
  );
}
