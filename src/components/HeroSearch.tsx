"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { ArrowRight, Check, ChevronDown, MapPin } from "lucide-react";
import { locations } from "@/lib/locations";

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

type Menu = "concern" | "clinic" | null;

export function HeroSearch() {
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const clinicButton = useRef<HTMLButtonElement>(null);
  const [concern, setConcern] = useState("");
  const [menu, setMenu] = useState<Menu>(null);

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
    const trimmed = concern.trim();
    if (location) params.set("location", location);
    if (trimmed) params.set("concern", trimmed);
    const qs = params.toString();
    router.push(qs ? `/book?${qs}` : "/book");
  };

  const pickConcern = (c: string) => {
    setConcern(c);
    setMenu("clinic");
    clinicButton.current?.focus();
  };

  const q = concern.trim().toLowerCase();
  const matches = concerns.filter((c) => !q || concerns.includes(concern) || c.toLowerCase().includes(q));

  return (
    <div ref={root} className="relative w-full max-w-[860px] text-left">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (menu === "concern") return pickConcern(concern);
          book();
        }}
        className="flex flex-col gap-1 rounded-[28px] border border-line bg-white p-2 shadow-[0_30px_60px_-30px_rgba(12,12,13,0.3)] sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:pl-2"
      >
        <label
          className={clsx(
            "flex cursor-text flex-col gap-0.5 rounded-[22px] px-4 py-2.5 transition-colors sm:flex-[1.2] sm:rounded-full sm:px-6",
            menu === "concern" ? "bg-bone-2" : "hover:bg-bone-2/60",
          )}
        >
          <span className="text-[12px] font-medium">What hurts</span>
          <input
            type="text"
            name="concern"
            role="combobox"
            aria-expanded={menu === "concern"}
            aria-controls="hero-concerns"
            autoComplete="off"
            value={concern}
            maxLength={80}
            onFocus={() => setMenu("concern")}
            onClick={() => setMenu("concern")}
            onChange={(e) => {
              setConcern(e.target.value);
              setMenu("concern");
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                root.current?.querySelector<HTMLButtonElement>("#hero-concerns button")?.focus();
              }
            }}
            placeholder="Lower back, neck, headaches…"
            className="w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-faint"
          />
        </label>
        <span aria-hidden className="mx-4 h-px bg-line sm:mx-0 sm:h-9 sm:w-px" />
        <button
          ref={clinicButton}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={menu === "clinic"}
          onClick={() => setMenu(menu === "clinic" ? null : "clinic")}
          className={clsx(
            "relative flex flex-col gap-0.5 rounded-[22px] px-4 py-2.5 text-left transition-colors sm:flex-1 sm:rounded-full sm:px-6",
            menu === "clinic" ? "bg-bone-2" : "hover:bg-bone-2/60",
          )}
        >
          <span className="text-[12px] font-medium">Nearest clinic</span>
          <span className="text-[15px] text-ink-soft">Choose a clinic</span>
          <ChevronDown
            aria-hidden
            className={clsx("absolute right-5 bottom-3.5 size-4 text-muted transition-transform", menu === "clinic" && "rotate-180")}
          />
        </button>
        <button
          type="submit"
          className="h-14 shrink-0 rounded-full bg-red px-7 text-[16px] font-medium text-white transition-colors hover:bg-red-deep"
        >
          Book a visit
        </button>
      </form>

      {menu === "concern" && matches.length > 0 && (
        <div
          id="hero-concerns"
          role="listbox"
          aria-label="Common reasons"
          className="menu-pop absolute top-full left-0 z-20 mt-3 w-full rounded-[24px] border border-line bg-white p-2 shadow-[0_30px_70px_-30px_rgba(12,12,13,0.4)] sm:w-[440px]"
        >
          <p className="px-3 pt-2 pb-1.5 text-[12px] text-muted">Common reasons</p>
          <div className="grid gap-0.5 sm:grid-cols-2">
            {matches.map((c) => (
              <button
                key={c}
                type="button"
                role="option"
                aria-selected={concern === c}
                onClick={() => pickConcern(c)}
                className="flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-[14.5px] text-ink-soft outline-none transition-colors hover:bg-bone-2 hover:text-ink focus-visible:bg-bone-2 focus-visible:text-ink"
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
          role="listbox"
          aria-label="Clinics"
          className="menu-pop absolute top-full right-0 z-20 mt-3 max-h-[min(420px,60svh)] w-full overflow-y-auto overscroll-contain rounded-[24px] border border-line bg-white p-2 shadow-[0_30px_70px_-30px_rgba(12,12,13,0.4)] sm:w-[460px]"
        >
          <p className="px-3 pt-2 pb-1.5 text-[12px] text-muted">
            {concern.trim() ? (
              <>
                Booking for <span className="text-ink">{concern.trim().toLowerCase()}</span> · pick a clinic to continue
              </>
            ) : (
              "Pick a clinic to continue"
            )}
          </p>
          {locations.map((l) => (
            <button
              key={l.slug}
              type="button"
              role="option"
              aria-selected={false}
              onClick={() => book(l.slug)}
              className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left outline-none transition-colors hover:bg-bone-2 focus-visible:bg-bone-2"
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
  );
}
