"use client";

import { type ReactNode, type Ref, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, LocateFixed, MapPin, Search, X } from "lucide-react";
import { locations, type Location } from "@/lib/locations";
import { nearestClinic } from "@/lib/geo";
import { getLenis } from "./motion/SmoothScroll";
import { useDialog } from "./useDialog";
import { SkeletonCanvas } from "./skeleton/SkeletonCanvas";

const concerns = [
  "Lower back pain",
  "Neck pain",
  "Sciatica",
  "Headaches & migraines",
  "Shoulder & joint pain",
  "Car accident injury",
  "Sports injury",
  "Allergies",
  "Nutrition & weight",
  "Something else",
];

/** Which part of the 3D skeleton each reason lights up (condition slugs from skeleton/anatomy.ts). */
const concernArea: Record<string, string> = {
  "Lower back pain": "back-pain",
  "Neck pain": "neck-pain",
  Sciatica: "sciatica",
  "Headaches & migraines": "headaches",
  "Shoulder & joint pain": "shoulder-pain",
  "Car accident injury": "whiplash",
  "Sports injury": "knee-pain",
};
const areaConcern: Record<string, string> = {
  ...Object.fromEntries(Object.entries(concernArea).map(([c, a]) => [a, c])),
  "hip-pain": "Shoulder & joint pain",
};

/** Reasons tied to a service only some clinics offer: the clinic list and booking narrow to those clinics. */
const concernService: Record<string, string> = { Allergies: "allergy-testing" };

type Menu = "concern" | "clinic" | null;

const wideQuery = "(min-width: 1024px)";
const subscribeWide = (cb: () => void) => {
  const mq = window.matchMedia(wideQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** Hero body: the heading slot, the search, and (desktop only) a 3D skeleton that shows the area you pick. */
export function HeroSearch({ heading }: { heading: ReactNode }) {
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const clinicButton = useRef<HTMLButtonElement>(null);
  const [concern, setConcern] = useState("");
  const [menu, setMenu] = useState<Menu>(null);
  const [sheet, setSheet] = useState<Menu>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const wide = useSyncExternalStore(subscribeWide, () => window.matchMedia(wideQuery).matches, () => false);
  const area = preview ?? concernArea[concern] ?? null;
  const service = concernService[concern];
  const clinics = service ? locations.filter((l) => l.services.includes(service)) : locations;

  useEffect(() => {
    if (!menu) return;
    const onDown = (e: PointerEvent) => {
      if (!(e.target instanceof Node && root.current?.contains(e.target))) setMenu(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const book = (location?: string) => {
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (concern) params.set("concern", concern);
    if (service) params.set("service", service);
    const qs = params.toString();
    router.push(qs ? `/book?${qs}` : "/book");
  };

  const pickConcern = (c: string) => {
    setConcern(c);
    setMenu("clinic");
    clinicButton.current?.focus({ preventScroll: true });
  };

  return (
    <div className="container-x lg:grid lg:min-h-[min(640px,calc(100svh-var(--header-h)-12rem))] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:flex-1 lg:gap-10">
      <div className="flex flex-col items-center text-center lg:items-start lg:self-center lg:text-left">
        {heading}
        <div data-reveal data-delay="0.4" className="relative z-10 mt-9 flex w-full justify-center lg:justify-start">
          <div ref={root} className="relative w-full max-w-[860px] text-left">
            <button
              type="button"
              onClick={() => setSheet("concern")}
              className="flex h-[60px] w-full items-center gap-3 rounded-[18px] border border-line bg-white pr-2 pl-5 text-left shadow-[0_24px_50px_-24px_rgba(12,12,13,0.35)] sm:hidden"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[12px] font-medium">What hurts?</span>
                <span className="block truncate text-[15px] text-muted">Lower back, neck, headaches…</span>
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-red text-white">
                <Search className="size-5" />
              </span>
            </button>
            {sheet && (
              <MobileSheet
                step={sheet}
                concern={concern}
                onClose={() => setSheet(null)}
                onBack={() => setSheet("concern")}
                onConcern={(c) => {
                  setConcern(c);
                  setSheet("clinic");
                }}
                clinics={clinics}
                onClinic={(slug) => {
                  setSheet(null);
                  book(slug);
                }}
              />
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                book();
              }}
              className="hidden items-center gap-2 rounded-[20px] border border-line bg-white p-2 shadow-[0_30px_60px_-30px_rgba(12,12,13,0.3)] sm:flex"
            >
              <MenuTrigger
                label="What hurts"
                open={menu === "concern"}
                onToggle={() => setMenu(menu === "concern" ? null : "concern")}
                className="flex-[1.2]"
              >
                <span className={clsx("truncate pr-6 text-[15px]", concern ? "text-ink" : "text-ink-soft")}>
                  {concern || "Choose what hurts"}
                </span>
              </MenuTrigger>
              <span aria-hidden className="h-9 w-px bg-line" />
              <MenuTrigger
                ref={clinicButton}
                label="Nearest clinic"
                open={menu === "clinic"}
                onToggle={() => setMenu(menu === "clinic" ? null : "clinic")}
                className="flex-1"
              >
                <span className="text-[15px] text-ink-soft">Choose a clinic</span>
              </MenuTrigger>
              <button
                type="submit"
                className="h-14 shrink-0 rounded-[14px] bg-red px-7 text-[16px] font-medium text-white transition-colors hover:bg-red-deep"
              >
                Book a visit
              </button>
            </form>

            {menu === "concern" && (
              <div
                role="group"
                aria-label="Common reasons"
                className="menu-pop absolute top-full left-0 z-20 mt-3 w-[440px] rounded-[24px] border border-line bg-white p-2 shadow-[0_30px_70px_-30px_rgba(12,12,13,0.4)]"
              >
                <p className="px-3 pt-2 pb-1.5 text-[12px] text-muted">Common reasons</p>
                <div className="grid grid-cols-2 gap-0.5">
                  {concerns.map((c) => (
                    <button
                      key={c}
                      type="button"
                      aria-pressed={concern === c}
                      onClick={() => pickConcern(c)}
                      onPointerEnter={() => setPreview(concernArea[c] ?? null)}
                      onPointerLeave={() => setPreview(null)}
                      onFocus={() => setPreview(concernArea[c] ?? null)}
                      onBlur={() => setPreview(null)}
                      className="flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-[14.5px] text-ink-soft transition-colors hover:bg-bone-2 hover:text-ink focus-visible:bg-bone-2 focus-visible:text-ink"
                    >
                      {c}
                      {concern === c && <Check className="size-4 shrink-0 text-red" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {menu === "clinic" && (
              <div
                role="group"
                aria-label="Clinics"
                className="menu-pop absolute top-full right-0 z-20 mt-3 max-h-[min(420px,60svh)] w-[460px] overflow-y-auto overscroll-contain rounded-[24px] border border-line bg-white p-2 shadow-[0_30px_70px_-30px_rgba(12,12,13,0.4)]"
              >
                <p className="px-3 pt-2 pb-1.5 text-[12px] text-muted">
                  {concern ? (
                    <>
                      Booking for <span className="text-ink">{concern.toLowerCase()}</span> · pick a clinic to continue
                    </>
                  ) : (
                    "Pick a clinic to continue"
                  )}
                </p>
                {clinics.map((l) => (
                  <button
                    key={l.slug}
                    type="button"
                    onClick={() => book(l.slug)}
                    className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-bone-2 focus-visible:bg-bone-2"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-bone-2 text-muted transition-colors group-hover:bg-red group-hover:text-white">
                      <MapPin className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-medium text-ink">{l.name}</span>
                      <span className="block truncate text-[13px] text-muted">
                        {l.street}, {l.locality}
                      </span>
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-red" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      {wide && (
        <div className="relative min-h-[560px] lg:-mt-8 lg:-mr-8 lg:-mb-10 xl:-mr-[max(3rem,calc((100vw-1440px)/2+3rem))]">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 [background-image:radial-gradient(circle,rgba(12,12,13,0.12)_1px,transparent_1.2px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_70%)]"
          />
          <SkeletonCanvas
            active={area}
            overview={{ zoom: 1.7, y: 0.7, rot: -0.6 }}
            onPick={(slug) => {
              const c = areaConcern[slug];
              if (c) pickConcern(c);
            }}
            className="absolute inset-0 [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,#000_16%,#000_80%,transparent),linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
          />
        </div>
      )}
    </div>
  );
}

type MenuTriggerProps = {
  ref?: Ref<HTMLButtonElement>;
  label: string;
  open: boolean;
  onToggle: () => void;
  className: string;
  children: ReactNode;
};

function MenuTrigger({ ref, label, open, onToggle, className, children }: MenuTriggerProps) {
  return (
    <button
      ref={ref}
      type="button"
      aria-expanded={open}
      onClick={onToggle}
      className={clsx(
        "relative flex flex-col gap-0.5 rounded-[14px] px-6 py-2.5 text-left transition-colors",
        className,
        open ? "bg-bone-2" : "hover:bg-bone-2/60",
      )}
    >
      <span className="text-[12px] font-medium">{label}</span>
      {children}
      <ChevronDown
        aria-hidden
        className={clsx("absolute right-5 bottom-3.5 size-4 text-muted transition-transform", open && "rotate-180")}
      />
    </button>
  );
}

type SheetProps = {
  step: "concern" | "clinic";
  concern: string;
  onClose: () => void;
  onBack: () => void;
  onConcern: (c: string) => void;
  clinics: Location[];
  onClinic: (slug: string) => void;
};

const nearMeLabel = {
  idle: "Use my location",
  locating: "Finding your nearest clinic…",
  failed: "Couldn’t get your location, pick below",
  denied: "Location is off for this site, pick below",
};

/** Phone flow: full-screen "What hurts?" list, then a full-screen clinic list that books on tap. */
function MobileSheet({ step, concern, clinics, onClose, onBack, onConcern, onClinic }: SheetProps) {
  const [geo, setGeo] = useState<keyof typeof nearMeLabel>("idle");
  const dialog = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  // Bumped when the user leaves the clinic step or closes the sheet, so a late location fix can't navigate.
  const geoRequest = useRef(0);
  useDialog({ open: true, panel: dialog, onClose, closeWhen: "(min-width: 640px)" });

  const firstStep = useRef(step);
  useEffect(() => {
    geoRequest.current++;
    // The list under the header remounts on each step: move focus to the new step's title.
    if (step !== firstStep.current) heading.current?.focus({ preventScroll: true });
    firstStep.current = step;
  }, [step]);
  useEffect(() => () => void geoRequest.current++, []);

  useEffect(() => {
    const lenis = getLenis();
    const html = document.documentElement;
    html.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      html.style.overflow = "";
      lenis?.start();
    };
  }, []);

  const nearMe = () => {
    if (!("geolocation" in navigator)) return setGeo("failed");
    setGeo("locating");
    const request = ++geoRequest.current;
    navigator.geolocation.getCurrentPosition(
      ({ coords: c }) => request === geoRequest.current && onClinic(nearestClinic(c.latitude, c.longitude, clinics)),
      (e) => request === geoRequest.current && setGeo(e.code === e.PERMISSION_DENIED ? "denied" : "failed"),
      { timeout: 15000, maximumAge: 300000 },
    );
  };

  const back = () => {
    setGeo("idle");
    onBack();
  };

  const first = step === "concern";
  const title = first ? "What hurts?" : "Nearest clinic";
  const row = "flex w-full items-center gap-4 border-b border-line py-4 text-left active:bg-bone-2";

  return createPortal(
    <div ref={dialog} role="dialog" aria-modal="true" aria-label={title} className="sheet-in fixed inset-0 z-[60] flex flex-col bg-white sm:hidden">
      <header className="grid h-14 shrink-0 grid-cols-[44px_1fr_44px] items-center border-b border-line px-2">
        <button
          type="button"
          onClick={first ? onClose : back}
          aria-label={first ? "Close" : "Back"}
          className="grid size-11 place-items-center text-ink"
        >
          {first ? <X className="size-5" /> : <ChevronLeft className="size-6" />}
        </button>
        <h2 ref={heading} tabIndex={-1} className="text-center text-[16px] font-medium outline-none">
          {title}
        </h2>
        <span className="text-center font-mono text-[11px] text-muted">{first ? "1/2" : "2/2"}</span>
      </header>

      <div key={step} className="sheet-step min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-[calc(env(safe-area-inset-bottom)+1.5rem)]">
        {first ? (
          <ul>
            {concerns.map((c) => (
              <li key={c}>
                <button type="button" onClick={() => onConcern(c)} className={row}>
                  <span className={clsx("flex-1 text-[17px]", concern === c ? "font-medium text-ink" : "text-ink-soft")}>{c}</span>
                  {concern === c ? <Check className="size-5 text-red" /> : <ChevronRight className="size-5 text-faint" />}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <p className="pt-4 pb-1 text-[13px] text-muted">
              For <span className="text-ink">{concern.toLowerCase()}</span>. Pick a clinic and we’ll open your booking.
            </p>
            <button type="button" onClick={nearMe} disabled={geo === "locating"} className={clsx(row, "disabled:opacity-60")}>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-red/10 text-red">
                <LocateFixed className="size-5" />
              </span>
              <span className="flex-1 text-[17px] font-medium text-red">{nearMeLabel[geo]}</span>
            </button>
            <ul>
              {clinics.map((l) => (
                <li key={l.slug}>
                  <button type="button" onClick={() => onClinic(l.slug)} className={row}>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-bone-2 text-muted">
                      <MapPin className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[17px] font-medium text-ink">{l.name}</span>
                      <span className="block truncate text-[13.5px] text-muted">
                        {l.street}, {l.locality}
                      </span>
                    </span>
                    <ChevronRight className="size-5 shrink-0 text-faint" />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
