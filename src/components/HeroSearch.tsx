"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { locations } from "@/lib/locations";

const common = ["Lower back", "Neck", "Sciatica", "Headaches", "Car accident"];

export function HeroSearch() {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [concern, setConcern] = useState("");
  const [location, setLocation] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    const trimmed = concern.trim();
    if (location) params.set("location", location);
    if (trimmed) params.set("concern", trimmed);
    const qs = params.toString();
    router.push(qs ? `/book?${qs}` : "/book");
  };

  return (
    <div className="w-full max-w-[860px]">
      <form
        onSubmit={submit}
        className="flex flex-col gap-1 rounded-[28px] border border-line bg-white p-2 shadow-[0_30px_60px_-30px_rgba(12,12,13,0.3)] sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:pl-7"
      >
        <label className="flex flex-col gap-0.5 rounded-2xl px-4 py-2.5 text-left sm:flex-[1.2] sm:px-0 sm:py-0">
          <span className="text-[12px] font-medium">What hurts</span>
          <input
            ref={input}
            type="text"
            name="concern"
            value={concern}
            maxLength={80}
            onChange={(e) => setConcern(e.target.value)}
            placeholder="Lower back, neck, headaches…"
            className="w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-faint"
          />
        </label>
        <span aria-hidden className="mx-4 h-px bg-line sm:mx-0 sm:h-9 sm:w-px" />
        <label className="relative flex flex-col gap-0.5 rounded-2xl px-4 py-2.5 text-left sm:flex-1 sm:py-0 sm:pl-5">
          <span className="text-[12px] font-medium">Nearest clinic</span>
          <select
            name="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full appearance-none bg-transparent pr-6 text-[15px] text-ink-soft outline-none"
          >
            <option value="">Choose a clinic</option>
            {locations.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.name}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-4 bottom-3 size-4 text-muted sm:right-3 sm:bottom-0.5" />
        </label>
        <button
          type="submit"
          className="h-14 shrink-0 rounded-full bg-red px-7 text-[16px] font-medium text-white transition-colors hover:bg-red-deep"
        >
          Book a visit
        </button>
      </form>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <span className="text-[13px] text-muted">Common:</span>
        {common.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={concern === c}
            onClick={() => {
              setConcern(c);
              input.current?.focus();
            }}
            className="rounded-full border border-line bg-white px-3.5 py-2 text-[13px] text-ink-soft transition-colors hover:border-ink/30 hover:text-ink aria-pressed:border-ink aria-pressed:text-ink"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
