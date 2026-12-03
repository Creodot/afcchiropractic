"use client";

import { type ReactNode, useState } from "react";
import clsx from "clsx";
import { Pause, Play } from "lucide-react";

/** Endless horizontal scroll of `children` (rendered twice by the caller), with a pause button (WCAG 2.2.2). */
export function Marquee({ label, children }: { label: string; children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <div className="flex items-center justify-center gap-2">
        <p className="text-[13px] text-muted">{label}</p>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-pressed={paused}
          aria-label="Pause the insurance logos"
          className="grid size-7 place-items-center rounded-full text-muted transition-colors hover:bg-bone-2 hover:text-ink motion-reduce:hidden"
        >
          {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
        </button>
      </div>
      <div className="mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className={clsx("marquee-track flex w-max hover:[animation-play-state:paused]", paused && "[animation-play-state:paused]")}>{children}</div>
      </div>
    </>
  );
}
