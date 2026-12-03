import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { team } from "@/lib/team";
import { locations } from "@/lib/locations";
import { site } from "@/lib/site";

type Tile =
  | { kind: "photo"; src: string; label: string; href: string }
  | { kind: "person"; name: string }
  | { kind: "stat"; value: string; eyebrow: string; label: string; tone: "red" | "ink" | "sand" };

const columns: { direction: "up" | "down"; duration: number; offset: string; tiles: Tile[] }[] = [
  {
    direction: "up",
    duration: 48,
    offset: "mt-0",
    tiles: [
      { kind: "photo", src: "/photos/chiro-adjustment.jpg", label: "Chiropractic care", href: "/services/chiropractic-care" },
      { kind: "person", name: "Ryan Sculley" },
      { kind: "stat", value: String(locations.length), eyebrow: "Locations", label: "clinics across the Valley", tone: "red" },
      { kind: "photo", src: "/photos/rehab-exercise.jpg", label: "Physical rehab", href: "/services/physical-rehabilitation" },
    ],
  },
  {
    direction: "down",
    duration: 58,
    offset: "-mt-[120px]",
    tiles: [
      { kind: "person", name: "Natalie Fahs" },
      { kind: "photo", src: "/photos/consult.jpg", label: "Medical evaluation", href: "/services/medical-modalities" },
      { kind: "stat", value: "30+", eyebrow: "Care team", label: "chiropractors & medical providers", tone: "ink" },
      { kind: "photo", src: "/photos/rehab-band.jpg", label: "Corrective exercise", href: "/services/physical-rehabilitation" },
      { kind: "person", name: "Bryce Hendy" },
    ],
  },
  {
    direction: "up",
    duration: 52,
    offset: "-mt-[60px]",
    tiles: [
      { kind: "photo", src: "/photos/chiro-shoulder.jpg", label: "Sports injuries", href: "/services/sports-medicine" },
      { kind: "person", name: "Petula Gillingham" },
      { kind: "stat", value: String(site.foundingYear), eyebrow: "Since", label: "one team, one plan", tone: "sand" },
      { kind: "photo", src: "/photos/laser-therapy.jpg", label: "Laser therapy", href: "/services/laser-therapy" },
      { kind: "photo", src: "/photos/front-desk.jpg", label: "Same-week visits", href: "/book" },
    ],
  },
];

const tones = {
  red: "bg-red text-white [&_span]:text-white/80",
  ink: "bg-ink text-white [&_span]:text-white/70",
  sand: "bg-bone-2 text-ink [&_span]:text-muted",
};

function TileView({ tile, hidden }: { tile: Tile; hidden: boolean }) {
  if (tile.kind === "photo") {
    return (
      <Link
        href={tile.href}
        tabIndex={hidden ? -1 : undefined}
        className="group relative block aspect-[4/5] shrink-0 overflow-hidden rounded-[20px] bg-bone-2"
      >
        <Image src={tile.src} alt="" fill sizes="20vw" loading={hidden ? "lazy" : "eager"} className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[12.5px] leading-none text-ink">
          <span aria-hidden className="size-1.5 rounded-full bg-red" />
          {tile.label}
        </span>
      </Link>
    );
  }
  if (tile.kind === "person") {
    const m = team.find((p) => p.name === tile.name);
    if (!m) return null;
    return (
      <figure className="relative aspect-[3/4] shrink-0 overflow-hidden rounded-[20px] bg-bone-2">
        <Image src={m.image} alt={hidden ? "" : `${m.name}, ${m.credentials}`} fill sizes="20vw" loading={hidden ? "lazy" : "eager"} className="object-cover object-top grayscale" />
        <figcaption className="absolute inset-x-2.5 bottom-2.5 rounded-xl bg-white px-3 py-2 text-[12.5px] leading-snug">
          <span className="block font-medium">
            {m.name}, {m.credentials}
          </span>
          <span className="text-muted">{locations.find((l) => l.slug === m.location)?.name}</span>
        </figcaption>
      </figure>
    );
  }
  return (
    <div className={clsx("flex aspect-[4/3.4] shrink-0 flex-col justify-between rounded-[20px] p-5", tones[tile.tone])}>
      <span className="text-[12.5px]">{tile.eyebrow}</span>
      <div>
        <div className="text-5xl leading-none tracking-[-0.04em]">{tile.value}</div>
        <span className="mt-1.5 block text-[13.5px]">{tile.label}</span>
      </div>
    </div>
  );
}

export function HeroWall({ className }: { className?: string }) {
  return (
    <section
      aria-label="Our clinics and providers"
      className={clsx(
        "hero-wall grid min-h-0 grid-cols-3 gap-3.5 [mask-image:linear-gradient(to_bottom,transparent,#000_9%,#000_86%,transparent)]",
        className,
      )}
    >
      {columns.map((col) => (
        <div key={col.offset} className="h-full overflow-hidden">
          <div
            className={clsx("wall-track flex flex-col gap-3.5", col.direction === "up" ? "wall-up" : "wall-down", col.offset)}
            style={{ animationDuration: `${col.duration}s` }}
          >
            {[false, true].map((hidden) => (
              <div key={String(hidden)} aria-hidden={hidden || undefined} className="flex flex-col gap-3.5">
                {col.tiles.map((tile, i) => (
                  <TileView key={i} tile={tile} hidden={hidden} />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
