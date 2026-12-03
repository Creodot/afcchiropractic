"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight, LocateFixed, Phone } from "lucide-react";
import { locations, mapsUrl } from "@/lib/locations";
import { withBasePath } from "@/lib/base-path";
import { OpenStatus } from "./client-bits";

/** Geocoded clinic coordinates (OpenStreetMap / Nominatim). */
const coords: Record<string, [number, number]> = {
  surprise: [33.6374, -112.3669],
  peoria: [33.6235, -112.2205],
  phoenix: [33.5164, -112.0546],
  "desert-ridge": [33.6787, -111.9775],
  "tempe-chandler": [33.3347, -111.8987],
  mesa: [33.3801, -111.7635],
  gilbert: [33.2956, -111.7731],
  "east-mesa": [33.3621, -111.6358],
  "san-tan-valley": [33.1632, -111.5628],
};

const cities: [string, number, number][] = [
  ["Glendale", 33.5387, -112.186],
  ["Scottsdale", 33.494, -111.926],
  ["Tempe", 33.4255, -111.94],
  ["Chandler", 33.3062, -111.8413],
  ["Queen Creek", 33.2487, -111.6343],
];

/** Same bounds and equirectangular projection used to draw /map/valley-freeways.svg (1000 × 513). */
const W = -112.78;
const E = -111.24;
const S = 33.08;
const N = 33.74;
const pos = (lat: number, lng: number) => ({
  left: `${((lng - W) / (E - W)) * 100}%`,
  top: `${((N - lat) / (N - S)) * 100}%`,
});

const distance = ([a, b]: [number, number], [c, d]: [number, number]) =>
  Math.hypot(a - c, (b - d) * Math.cos((a * Math.PI) / 180));

export function ClinicMap() {
  const [active, setActive] = useState("gilbert");
  const [locating, setLocating] = useState(false);
  const loc = locations.find((l) => l.slug === active)!;

  const findNearest = () => {
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords: c }) => {
        const me: [number, number] = [c.latitude, c.longitude];
        const nearest = locations.reduce((a, b) => (distance(me, coords[a.slug]) <= distance(me, coords[b.slug]) ? a : b));
        setActive(nearest.slug);
        setLocating(false);
      },
      () => setLocating(false),
      { timeout: 10000 },
    );
  };

  return (
    <div className="relative overflow-hidden rounded-[var(--radius-xl2)] border border-line bg-[#f7f7f5]">
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[1000/513]">
        <div className="absolute inset-y-0 left-1/2 aspect-[1000/513] h-full -translate-x-1/2">
          <Image src={withBasePath("/map/valley-freeways.svg")} alt="" fill unoptimized className="select-none" />
          {cities.map(([name, lat, lng]) => (
            <span
              key={name}
              aria-hidden
              style={pos(lat, lng)}
              className="absolute hidden -translate-x-1/2 -translate-y-1/2 text-[11px] uppercase tracking-[0.14em] text-faint sm:block"
            >
              {name}
            </span>
          ))}
          {locations.map((l) => {
            const on = l.slug === active;
            return (
              <button
                key={l.slug}
                type="button"
                onClick={() => setActive(l.slug)}
                aria-pressed={on}
                aria-label={`${l.name} clinic`}
                style={pos(...coords[l.slug])}
                className={clsx("group absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center", on && "z-10")}
              >
                {on && <span className="absolute size-6 animate-ping rounded-full bg-red/25" />}
                <span
                  className={clsx(
                    "relative rounded-full transition-all",
                    on ? "size-4 bg-red ring-[6px] ring-red/20" : "size-3 bg-ink ring-4 ring-white group-hover:bg-red",
                  )}
                />
                <span
                  className={clsx(
                    "absolute top-full -mt-0.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12px] font-medium shadow-sm transition-colors",
                    on ? "bg-ink text-white" : "hidden bg-white/90 text-ink-soft group-hover:text-ink md:block",
                  )}
                >
                  {l.name}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={findNearest}
          disabled={locating}
          className="absolute bottom-3 left-3 inline-flex h-10 items-center gap-2 rounded-full bg-white pr-4 pl-3 text-[13.5px] font-medium shadow-[0_10px_30px_-14px_rgba(12,12,13,0.45)] hover:text-red disabled:opacity-60 sm:top-5 sm:bottom-auto sm:left-5 sm:h-11"
        >
          <LocateFixed className="size-4 text-red" /> {locating ? "Locating…" : "Find my nearest clinic"}
        </button>
      </div>

      <article className="border-t border-line bg-white p-5 sm:p-6 lg:absolute lg:bottom-6 lg:left-6 lg:w-[360px] lg:rounded-[22px] lg:border-0 lg:shadow-[0_24px_60px_-24px_rgba(12,12,13,0.45)]">
        <OpenStatus hours={loc.hours} />
        <h3 className="mt-2 text-[1.75rem] font-medium leading-tight tracking-[-0.03em]">{loc.name}</h3>
        <p className="mt-1 text-[14px] text-muted">
          {loc.street}, {loc.locality}, AZ {loc.postalCode}
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <a
            href={`tel:${loc.phone.tel}`}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-ink/12 text-[14px] font-medium hover:border-ink/30"
          >
            <Phone className="size-3.5" /> {loc.phone.label}
          </a>
          <Link
            href={`/book?location=${loc.slug}`}
            className="inline-flex h-11 items-center justify-center rounded-full bg-red text-[14px] font-medium text-white hover:bg-red-deep"
          >
            Book here
          </Link>
        </div>
        <div className="mt-4 flex items-center justify-between text-[13px] text-ink-soft">
          <a href={mapsUrl(loc)} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:text-red">
            Directions <ArrowUpRight className="size-3.5" />
          </a>
          <Link href={`/locations/${loc.slug}`} className="hover:text-red">
            Clinic details →
          </Link>
        </div>

        <ul className="mt-5 flex flex-wrap gap-1.5 md:hidden">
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
      </article>
    </div>
  );
}
