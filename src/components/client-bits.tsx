"use client";

import { type ReactNode, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import type { Location, DayCode } from "@/lib/locations";
import { formatTime } from "@/lib/locations";

const noop = () => () => {};

/** Re-render time-based UI every minute and when the tab becomes visible again. */
const everyMinute = (cb: () => void) => {
  const id = window.setInterval(cb, 60_000);
  document.addEventListener("visibilitychange", cb);
  return () => {
    window.clearInterval(id);
    document.removeEventListener("visibilitychange", cb);
  };
};

export function CurrentYear() {
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => 2026);
  return <>{year}</>;
}

const dayCodes: DayCode[] = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

/** Clinics are all in Arizona (America/Phoenix, no DST). */
function phoenixNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Phoenix",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const map: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return { day: dayCodes[map[get("weekday")]], minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

export function openStatus(loc: Pick<Location, "hours">) {
  const { day, minutes } = phoenixNow();
  const today = loc.hours.find((b) => b.days.includes(day))?.ranges ?? [];
  const current = today.find(([a, b]) => minutes >= toMin(a) && minutes < toMin(b));
  if (current) return { open: true, label: `Open · until ${formatTime(current[1])}` };
  const later = today.find(([a]) => toMin(a) > minutes);
  if (later) return { open: false, label: `Closed · opens ${formatTime(later[0])}` };
  return { open: false, label: "Closed now" };
}

export function OpenStatus({ hours, className }: { hours: Location["hours"]; className?: string }) {
  // Time-dependent: render only on the client to avoid hydration mismatch and keep pages static.
  const status = useSyncExternalStore(
    everyMinute,
    () => JSON.stringify(openStatus({ hours })),
    () => "",
  );
  if (!status) return <span className={clsx("inline-block h-5", className)} />;
  const s = JSON.parse(status) as { open: boolean; label: string };
  return (
    <span className={clsx("inline-flex items-center gap-2 text-sm", className)}>
      <span className={clsx("relative flex size-2", s.open ? "text-emerald-600" : "text-muted")}>
        {s.open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-60" />}
        <span className="relative inline-flex size-2 rounded-full bg-current" />
      </span>
      {s.label}
    </span>
  );
}

/** Leaves out its children on the given routes (e.g. the footer on the focused booking page). */
export function HiddenOn({ paths, children }: { paths: string[]; children: ReactNode }) {
  return paths.includes(usePathname().replace(/(.)\/$/, "$1")) ? null : children;
}
