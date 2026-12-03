import clsx from "clsx";

/**
 * Animated line illustrations for the services.
 * `data-draw` makes MotionScope trace the strokes in; `data-loop` shapes skip that and run their own CSS loop (`la-*` in globals.css).
 */
export type Motif = "spine" | "orbit" | "waves" | "pulse" | "fan" | "target" | "wells" | "leaf" | "descent" | "burst";

export const serviceMotif: Record<string, Motif> = {
  "chiropractic-care": "spine",
  "physical-rehabilitation": "orbit",
  "medical-modalities": "waves",
  "sports-medicine": "pulse",
  "accident-injury": "fan",
  "trigger-point-therapy": "target",
  "allergy-testing": "wells",
  "nutrition-detox": "leaf",
  "weight-management": "descent",
  "laser-therapy": "burst",
};

const W = 240;
const H = 160;
const cx = W / 2;
const cy = H / 2;
const r2 = (n: number) => Math.round(n * 100) / 100;
const delay = (s: number) => ({ animationDelay: `${r2(s)}s` });

function Dot({ x, y, r = 3.5, className }: { x: number; y: number; r?: number; className?: string }) {
  return <circle cx={x} cy={y} r={r} className={clsx("fill-red stroke-red", className)} />;
}

/** A red dot that travels along `d` forever. */
function Traveler({ d, dur, r = 3.5 }: { d: string; dur: number; r?: number }) {
  return (
    <circle
      data-loop
      r={r}
      className="la-travel fill-red stroke-none"
      style={{ offsetPath: `path("${d}")`, animationDuration: `${dur}s` }}
    />
  );
}

/** Vertebrae drift out of line, then click back into alignment. */
function Spine() {
  const n = 9;
  return (
    <>
      <path d={`M${cx},10 V150`} strokeDasharray="2 5" strokeOpacity={0.35} />
      {Array.from({ length: n }, (_, i) => {
        const t = i / (n - 1);
        const y = 16 + t * 128;
        const w = 26 + Math.sin(t * Math.PI) * 12;
        const style = { "--dx": `${r2(Math.sin(t * Math.PI * 2.2 + 0.6) * 9)}px`, ...delay(i * 0.05) };
        return (
          <g key={i} data-loop className="la-align" style={style}>
            <rect x={r2(cx - w / 2)} y={r2(y - 5)} width={r2(w)} height={10} rx={4} className="fill-white" />
            <path d={`M${r2(cx - w / 2 - 10)},${r2(y)} H${r2(cx - w / 2)} M${r2(cx + w / 2)},${r2(y)} H${r2(cx + w / 2 + 10)}`} />
          </g>
        );
      })}
      <path d={`M24,${cy} H52 M188,${cy} H216`} strokeOpacity={0.5} />
      <g data-loop className="la-press">
        <Dot x={56} y={cy} r={3} />
      </g>
      <g data-loop className="la-press" style={delay(0.15)}>
        <Dot x={184} y={cy} r={3} />
      </g>
    </>
  );
}

/** A progress ring that fills rep by rep, with a dot orbiting the outside. */
function Orbit() {
  const R = 52;
  const ring = `M${cx},${cy - R} a${R},${R} 0 1,1 -0.01,0`;
  return (
    <>
      <circle cx={cx} cy={cy} r={R} strokeOpacity={0.25} />
      <path data-loop d={ring} pathLength={100} className="la-ring stroke-red" strokeWidth={2} />
      <circle cx={cx} cy={cy} r={R - 18} strokeDasharray="2 5" />
      <g data-loop className="la-spin" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        {[0, 90, 180, 270].map((a) => (
          <circle
            key={a}
            cx={r2(cx + Math.cos((a * Math.PI) / 180) * (R - 18))}
            cy={r2(cy + Math.sin((a * Math.PI) / 180) * (R - 18))}
            r={3}
            className="fill-white"
          />
        ))}
      </g>
      <text x={cx} y={cy + 4} textAnchor="middle" className="fill-ink/60 stroke-none font-mono text-[11px]">
        REP
      </text>
      <Traveler d={ring} dur={6} r={4} />
    </>
  );
}

/** Two electrode pads with current flowing between them. */
function Waves() {
  return (
    <>
      <rect x={14} y={58} width={26} height={44} rx={8} className="fill-white" />
      <rect x={200} y={58} width={26} height={44} rx={8} className="fill-white" />
      <Dot x={27} y={80} r={3} />
      <Dot x={213} y={80} r={3} />
      {[-16, 0, 16].map((off, i) => {
        let d = `M40,${80 + off}`;
        for (let x = 44; x <= 200; x += 4) {
          const t = (x - 40) / 160;
          d += ` L${x},${r2(80 + off * Math.sin(t * Math.PI) ** 0.6 + Math.sin(t * Math.PI * 6) * 6 * Math.sin(t * Math.PI))}`;
        }
        return <path key={off} data-loop d={d} className="la-flow" strokeOpacity={i === 1 ? 1 : 0.45} style={delay(-i * 0.4)} />;
      })}
    </>
  );
}

/** An ECG trace with a bright segment racing along it. */
function Pulse() {
  const d = "M10,92 H70 L82,82 L94,92 H106 L118,30 L132,130 L144,72 L154,92 H230";
  return (
    <>
      <path d="M10,118 H230" strokeDasharray="2 6" strokeOpacity={0.5} />
      <path d={d} strokeOpacity={0.35} />
      <path data-loop d={d} pathLength={100} className="la-trace stroke-red" strokeWidth={2} />
      <g data-loop className="la-press" style={delay(0.55)}>
        <Dot x={118} y={30} />
      </g>
    </>
  );
}

/** Many scattered symptoms converge into one plan. */
function Fan() {
  const n = 9;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const y = r2(16 + (i * 128) / (n - 1));
        const d = `M20,${y} C80,${y} 112,${cy} 156,${cy}`;
        return (
          <g key={i}>
            <path d={d} strokeOpacity={0.3} />
            <path data-loop d={d} pathLength={100} className="la-trace" style={delay(i * 0.18)} />
          </g>
        );
      })}
      <path d={`M156,${cy} H220`} />
      <circle cx={156} cy={cy} r={5} className="fill-white" />
      <g data-loop className="la-press" style={delay(1)}>
        <Dot x={220} y={cy} />
      </g>
    </>
  );
}

/** Ripples spreading out from a trigger point. */
function Target() {
  return (
    <>
      <path d={`M${cx - 96},${cy} H${cx - 70} M${cx + 70},${cy} H${cx + 96} M${cx},6 V22 M${cx},138 V154`} strokeOpacity={0.5} />
      {[56, 40].map((r) => (
        <circle key={r} cx={cx} cy={cy} r={r} strokeOpacity={0.3} />
      ))}
      {[0, 0.8, 1.6].map((s) => (
        <circle key={s} data-loop cx={cx} cy={cy} r={56} className="la-ripple stroke-red" style={delay(s)} />
      ))}
      <Dot x={cx} y={cy} r={4.5} />
    </>
  );
}

/** A test tray whose wells react one after another. */
function Wells() {
  return (
    <>
      <rect x={20} y={22} width={200} height={116} rx={14} strokeOpacity={0.4} />
      {Array.from({ length: 18 }, (_, i) => {
        const col = i % 6;
        const row = Math.floor(i / 6);
        const x = 45 + col * 30;
        const y = 46 + row * 34;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={10} className="fill-white" />
            <circle
              data-loop
              cx={x}
              cy={y}
              r={10}
              className={clsx("la-well", i % 5 === 2 ? "fill-red stroke-red" : "fill-ink/15 stroke-none")}
              style={delay((col + row * 2) * 0.22)}
            />
          </g>
        );
      })}
    </>
  );
}

/** A leaf swaying, with drops falling from its tip. */
function Leaf() {
  return (
    <>
      <path d="M40,150 H200" strokeOpacity={0.4} />
      <g data-loop className="la-sway" style={{ transformOrigin: `${cx}px 140px` }}>
        <path d={`M${cx},140 C${cx - 62},112 ${cx - 52},34 ${cx},14 C${cx + 52},34 ${cx + 62},112 ${cx},140 Z`} className="fill-white" />
        <path d={`M${cx},140 V26`} />
        {[0, 1, 2, 3, 4].map((i) => {
          const y = 118 - i * 19;
          const w = 28 - Math.abs(i - 2) * 5;
          return <path key={i} d={`M${cx},${y} L${cx - w},${y - 14} M${cx},${y} L${cx + w},${y - 14}`} strokeOpacity={0.6} />;
        })}
      </g>
      {[0, 1.2].map((s, i) => (
        <circle key={s} data-loop cx={i ? 82 : 160} cy={60} r={3} className="la-drop fill-red stroke-red" style={delay(s)} />
      ))}
    </>
  );
}

/** A trend line heading down, with progress travelling along it. */
function Descent() {
  const pts: [number, number][] = [
    [28, 30],
    [66, 44],
    [104, 40],
    [142, 76],
    [180, 90],
    [214, 120],
  ];
  const d = `M${pts.map((p) => p.join(",")).join(" L")}`;
  return (
    <>
      <path d="M28,140 H220 M28,140 V14" strokeOpacity={0.4} />
      {[50, 80, 110].map((y) => (
        <path key={y} d={`M28,${y} H220`} strokeDasharray="2 6" strokeOpacity={0.3} />
      ))}
      <path d={d} />
      {pts.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={3} className="fill-white" />
      ))}
      <Traveler d={d} dur={4.5} r={4} />
    </>
  );
}

/** A laser head sweeping a beam across tissue. */
function Burst() {
  return (
    <>
      <rect x={cx - 18} y={10} width={36} height={22} rx={6} className="fill-white" />
      <path d={`M${cx},32 V40`} />
      <path d="M30,128 C70,118 170,118 210,128" strokeOpacity={0.5} />
      <path d="M30,140 C70,130 170,130 210,140" strokeOpacity={0.3} />
      <g data-loop className="la-beam" style={{ transformOrigin: `${cx}px 40px` }}>
        <path d={`M${cx},40 L${cx},122`} className="stroke-red" strokeWidth={2} />
        <path d={`M${cx - 8},40 L${cx - 16},122 M${cx + 8},40 L${cx + 16},122`} className="stroke-red" strokeOpacity={0.3} />
        <circle cx={cx} cy={122} r={8} className="fill-red/15 stroke-none" />
        <Dot x={cx} y={122} r={3} />
      </g>
    </>
  );
}

const motifs: Record<Motif, () => React.ReactElement> = {
  spine: Spine,
  orbit: Orbit,
  waves: Waves,
  pulse: Pulse,
  fan: Fan,
  target: Target,
  wells: Wells,
  leaf: Leaf,
  descent: Descent,
  burst: Burst,
};

export function LineArt({ motif, className }: { motif: Motif; className?: string }) {
  const M = motifs[motif];
  return (
    <svg
      data-draw
      viewBox={`0 0 ${W} ${H}`}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={clsx("overflow-visible text-ink/75", className)}
    >
      <M />
    </svg>
  );
}
