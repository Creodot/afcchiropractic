"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import clsx from "clsx";
import { gsap } from "gsap";
import { ArrowUpRight, MapPin, Navigation, Phone } from "lucide-react";
import { locations, mapsUrl, type Location } from "@/lib/locations";
import { OpenStatus } from "./client-bits";

const regions = ["All", "East Valley", "West Valley", "Central & North Phoenix"] as const;

export function LocationsExplorer({ limit }: { limit?: number }) {
  const [region, setRegion] = useState<(typeof regions)[number]>("All");
  const list = locations.filter((l) => region === "All" || l.region === region).slice(0, limit);
  const grid = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!grid.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(grid.current.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "expo.out", stagger: 0.05 });
  }, [region]);

  return (
    <div>
      <div role="group" aria-label="Filter clinics by area" className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
        {regions.map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={region === r}
            onClick={() => setRegion(r)}
            className={clsx(
              "h-10 shrink-0 rounded-full border px-4 text-sm transition-colors",
              region === r ? "border-ink bg-ink text-bone" : "border-ink/15 text-ink-soft hover:border-ink/40",
            )}
          >
            {r}
            <span className={clsx("ml-1.5", region === r ? "text-bone/70" : "text-muted")}>
              {r === "All" ? locations.length : locations.filter((l) => l.region === r).length}
            </span>
          </button>
        ))}
      </div>
      <div ref={grid} className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {list.map((l) => (
          <LocationCard key={l.slug} loc={l} />
        ))}
      </div>
    </div>
  );
}

function LocationCard({ loc }: { loc: Location }) {
  return (
    <article className="group relative flex flex-col rounded-[1.25rem] border border-ink/10 bg-white/60 p-5 transition-colors duration-500 hover:border-ink/25 hover:bg-white lg:p-6">
      <div className="relative -mx-2 -mt-2 mb-5 aspect-[16/10] overflow-hidden rounded-xl bg-sand lg:-mx-3 lg:-mt-3">
        <Image
          src={loc.image}
          alt={`Care at AFC ${loc.name}`}
          fill
          sizes="(min-width:1280px) 30vw, (min-width:768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-muted">{loc.region}</p>
          <h3 className="mt-1.5 text-2xl font-medium tracking-[-0.02em]">
            <Link href={`/locations/${loc.slug}`} className="after:absolute after:inset-0">
              {loc.name}
            </Link>
          </h3>
        </div>
        <span className="grid size-10 place-items-center rounded-full bg-bone-2 transition-[background-color,color,transform] duration-500 group-hover:rotate-45 group-hover:bg-red group-hover:text-white">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <OpenStatus hours={loc.hours} className="mt-4 text-ink-soft" />
      <p className="mt-3 flex gap-2 text-[15px] text-ink-soft">
        <MapPin className="mt-0.5 size-4 shrink-0 text-muted" />
        <span>
          {loc.street}
          <br />
          {loc.locality}, AZ {loc.postalCode}
        </span>
      </p>
      <div className="relative z-10 mt-6 flex gap-2 pt-1">
        <a
          href={`tel:${loc.phone.tel}`}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-ink text-sm text-bone hover:bg-ink-soft"
        >
          <Phone className="size-3.5" /> {loc.phone.label}
        </a>
        <a
          href={mapsUrl(loc)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Directions to AFC ${loc.name}`}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-ink/15 px-4 text-sm hover:border-ink"
        >
          <Navigation className="size-3.5" /> Directions
        </a>
      </div>
    </article>
  );
}
