import clsx from "clsx";

/**
 * Thin line illustrations (Polar-style) for services and disciplines.
 * `data-draw` makes MotionScope trace every stroke in when it scrolls into view.
 */
export type Motif =
  | "spine"
  | "orbit"
  | "waves"
  | "pulse"
  | "fan"
  | "target"
  | "wells"
  | "leaf"
  | "descent"
  | "burst"
  | "cross";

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
const H = 140;
const cx = W / 2;
const cy = H / 2;
const r2 = (n: number) => Math.round(n * 100) / 100;

function Spine() {
  const n = 11;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const t = i / (n - 1);
        const x = cx + Math.sin(t * Math.PI * 1.3 - 0.4) * 10;
        const y = 14 + t * 112;
        const w = 22 + Math.sin(t * Math.PI) * 10;
        return <rect key={i} x={r2(x - w / 2)} y={r2(y - 3.5)} width={r2(w)} height={7} rx={3.5} />;
      })}
      <path d={`M${cx - 70},${cy + 6} H${cx - 30}`} />
      <path d={`M${cx + 30},${cy + 6} H${cx + 70}`} />
      <circle cx={cx - 30} cy={cy + 6} r={2.5} className="fill-red stroke-red" />
      <circle cx={cx + 30} cy={cy + 6} r={2.5} className="fill-red stroke-red" />
    </>
  );
}

function Orbit() {
  const R = 46;
  const nodes = [0.15, 0.45, 0.7, 0.92];
  return (
    <>
      <circle cx={cx} cy={cy} r={R} />
      <circle cx={cx} cy={cy} r={R - 16} strokeDasharray="2 5" />
      {nodes.map((n, i) => (
        <circle
          key={n}
          cx={r2(cx + Math.cos(n * Math.PI * 2) * R)}
          cy={r2(cy + Math.sin(n * Math.PI * 2) * R)}
          r={i === 0 ? 4 : 3.5}
          className={i === 0 ? "fill-red stroke-red" : "fill-white"}
        />
      ))}
    </>
  );
}

function Waves() {
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => {
        const amp = 6 + i * 3.4;
        const y0 = 34 + i * 14;
        let d = `M20,${y0}`;
        for (let x = 20; x <= 220; x += 10) d += ` L${x},${r2(y0 + Math.sin((x / 200) * Math.PI * 3 + i * 0.5) * amp * 0.5)}`;
        return <path key={i} d={d} strokeOpacity={1 - i * 0.12} />;
      })}
    </>
  );
}

function Pulse() {
  const pts = [
    [10, 80],
    [70, 80],
    [84, 70],
    [96, 80],
    [108, 80],
    [118, 28],
    [130, 116],
    [142, 64],
    [152, 80],
    [230, 80],
  ];
  return (
    <>
      <path d={`M${pts.map((p) => p.join(",")).join(" L")}`} />
      <path d="M10,104 H230" strokeDasharray="2 6" />
      <circle cx={118} cy={28} r={3.5} className="fill-red stroke-red" />
    </>
  );
}

function Fan() {
  const n = 11;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const y = 14 + (i * 112) / (n - 1);
        return <path key={i} d={`M24,${r2(y)} C80,${r2(y)} 110,${cy} 150,${cy}`} />;
      })}
      <path d={`M150,${cy} H222`} />
      <circle cx={150} cy={cy} r={4} className="fill-white" />
      <circle cx={222} cy={cy} r={3} className="fill-red stroke-red" />
    </>
  );
}

function Target() {
  return (
    <>
      {[54, 40, 26, 12].map((r) => (
        <circle key={r} cx={cx} cy={cy} r={r} />
      ))}
      <path d={`M${cx - 84},${cy} H${cx - 60} M${cx + 60},${cy} H${cx + 84} M${cx},4 V12 M${cx},128 V136`} />
      <circle cx={cx} cy={cy} r={3.5} className="fill-red stroke-red" />
    </>
  );
}

function Wells() {
  const filled = new Set([3, 9, 12]);
  return (
    <>
      {Array.from({ length: 18 }, (_, i) => {
        const col = i % 6;
        const row = Math.floor(i / 6);
        return (
          <circle
            key={i}
            cx={45 + col * 30}
            cy={36 + row * 34}
            r={10}
            className={filled.has(i) ? (i === 9 ? "fill-red stroke-red" : "fill-ink/10") : undefined}
          />
        );
      })}
    </>
  );
}

function Leaf() {
  return (
    <>
      <path d={`M${cx},128 C${cx - 70},100 ${cx - 56},26 ${cx},10 C${cx + 56},26 ${cx + 70},100 ${cx},128 Z`} />
      <path d={`M${cx},128 V22`} />
      {[0, 1, 2, 3, 4].map((i) => {
        const y = 108 - i * 18;
        const w = 30 - Math.abs(i - 2) * 5;
        return <path key={i} d={`M${cx},${y} L${cx - w},${y - 14} M${cx},${y} L${cx + w},${y - 14}`} />;
      })}
      <circle cx={cx} cy={22} r={3} className="fill-red stroke-red" />
    </>
  );
}

function Descent() {
  const pts = [
    [24, 26],
    [64, 40],
    [104, 36],
    [144, 70],
    [184, 84],
    [216, 112],
  ];
  return (
    <>
      <path d="M24,124 H220 M24,124 V14" strokeOpacity={0.5} />
      <path d={`M${pts.map((p) => p.join(",")).join(" L")}`} />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3} className={i === pts.length - 1 ? "fill-red stroke-red" : "fill-white"} />
      ))}
    </>
  );
}

function Burst() {
  const n = 23;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const a = Math.PI + (i / (n - 1)) * Math.PI;
        const len = 46 + (i % 3) * 14;
        return (
          <path
            key={i}
            d={`M${r2(cx + Math.cos(a) * 14)},${r2(120 + Math.sin(a) * 14)} L${r2(cx + Math.cos(a) * len)},${r2(120 + Math.sin(a) * len)}`}
          />
        );
      })}
      <circle cx={cx} cy={120} r={4} className="fill-red stroke-red" />
    </>
  );
}

function Cross() {
  return (
    <>
      <rect x={cx - 14} y={22} width={28} height={96} rx={4} />
      <rect x={cx - 48} y={56} width={96} height={28} rx={4} />
      <circle cx={cx} cy={cy} r={50} strokeDasharray="2 5" />
      <circle cx={cx} cy={cy} r={3.5} className="fill-red stroke-red" />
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
  cross: Cross,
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
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
      className={clsx("text-ink/70", className)}
    >
      <M />
    </svg>
  );
}
