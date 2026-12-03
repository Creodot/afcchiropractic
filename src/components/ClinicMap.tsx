"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight, Phone } from "lucide-react";
import { locations, mapsUrl } from "@/lib/locations";
import { OpenStatus } from "./client-bits";

/** Approximate clinic coordinates (lat, lng), projected onto an abstract map of the Valley. */
const coords: Record<string, [number, number]> = {
  surprise: [33.638, -112.36],
  peoria: [33.622, -112.222],
  phoenix: [33.516, -112.055],
  "desert-ridge": [33.676, -111.977],
  "tempe-chandler": [33.334, -111.905],
  mesa: [33.379, -111.776],
  gilbert: [33.302, -111.773],
  "east-mesa": [33.36, -111.635],
  "san-tan-valley": [33.168, -111.565],
};
const LNG = [-112.48, -111.46];
const LAT = [33.76, 33.08];
const project = ([lat, lng]: [number, number]) => ({
  x: ((lng - LNG[0]) / (LNG[1] - LNG[0])) * 100,
  y: ((lat - LAT[0]) / (LAT[1] - LAT[0])) * 100,
});

export function ClinicMap() {
  const [active, setActive] = useState("gilbert");
  const loc = locations.find((l) => l.slug === active)!;

  return (
    <div className="grid lg:grid-cols-12">
      {/* Map */}
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line lg:col-span-8 lg:aspect-auto lg:min-h-[560px] lg:border-b-0 lg:border-r">
        <div
          aria-hidden
          className="absolute inset-0 [background-image:radial-gradient(circle,rgba(12,12,13,0.16)_1px,transparent_1.2px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_85%)]"
        />
        {/* Freeway-ish guide lines */}
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full text-ink/15">
          <path d="M0,48 C30,46 60,52 100,50" stroke="currentColor" strokeWidth="0.25" fill="none" vectorEffect="non-scaling-stroke" />
          <path d="M44,0 C42,40 46,70 48,100" stroke="currentColor" strokeWidth="0.25" fill="none" vectorEffect="non-scaling-stroke" />
          <path d="M10,30 C40,20 70,25 92,60" stroke="currentColor" strokeWidth="0.25" fill="none" strokeDasharray="1 1.5" vectorEffect="non-scaling-stroke" />
        </svg>

        {locations.map((l) => {
          const p = project(coords[l.slug]);
          const on = l.slug === active;
          return (
            <button
              key={l.slug}
              type="button"
              onClick={() => setActive(l.slug)}
              onMouseEnter={() => setActive(l.slug)}
              aria-pressed={on}
              aria-label={`${l.name} clinic`}
              className="group absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              <span className="relative grid size-6 place-items-center">
                <span className={clsx("absolute inset-0 rounded-full", on ? "animate-ping bg-red/30" : "")} />
                <span
                  className={clsx(
                    "relative size-3 rounded-full ring-4 transition-all",
                    on ? "bg-red ring-red/15" : "bg-ink ring-white group-hover:bg-red",
                  )}
                />
              </span>
              <span
                className={clsx(
                  "absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors sm:text-xs",
                  on ? "bg-ink text-white" : "hidden bg-white/80 text-ink-soft sm:inline",
                )}
              >
                {l.name}
              </span>
            </button>
          );
        })}

        <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
          Phoenix metro · not to scale
        </span>
      </div>

      {/* Detail */}
      <div className="flex flex-col p-5 sm:p-8 lg:col-span-4">
        <OpenStatus hours={loc.hours} />
        <h3 className="mt-3 text-3xl font-medium tracking-[-0.03em]">{loc.name}</h3>
        <p className="mt-1 text-[15px] text-muted">
          {loc.street}, {loc.locality}, AZ {loc.postalCode}
        </p>
        <p className="mt-5 line-clamp-4 text-[15px] leading-relaxed text-ink-soft">{loc.intro}</p>
        <div className="mt-6 grid grid-cols-2 gap-2">
          <a
            href={`tel:${loc.phone.tel}`}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-ink/12 bg-white text-[14px] font-medium hover:border-ink/30"
          >
            <Phone className="size-3.5" /> {loc.phone.label}
          </a>
          <a
            href={mapsUrl(loc)}
            target="_blank"
            rel="noopener"
            className="inline-flex h-10 items-center justify-center gap-1 rounded-full border border-ink/12 bg-white text-[14px] font-medium hover:border-ink/30"
          >
            Directions <ArrowUpRight className="size-3.5" />
          </a>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-5 max-lg:mt-6">
          <Link href={`/locations/${loc.slug}`} className="text-[14px] text-ink-soft hover:text-red">
            Clinic details →
          </Link>
          <Link
            href={`/book?location=${loc.slug}`}
            className="inline-flex h-10 items-center rounded-full bg-red px-4 text-[14px] font-medium text-white hover:bg-red-deep"
          >
            Book in {loc.name}
          </Link>
        </div>

        <ul className="mt-6 flex flex-wrap gap-1.5 lg:hidden">
          {locations.map((l) => (
            <li key={l.slug}>
              <button
                type="button"
                onClick={() => setActive(l.slug)}
                className={clsx(
                  "rounded-full border px-3 py-1.5 text-[13px]",
                  l.slug === active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-soft",
                )}
              >
                {l.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
