/** Soft topographic line field used behind "stage" panels (the light take on Polar's grainy waves). */
export function Contours({ className, lines = 34 }: { className?: string; lines?: number }) {
  const W = 1200;
  const H = 700;
  const paths = Array.from({ length: lines }, (_, i) => {
    const t = i / (lines - 1);
    const y0 = -60 + t * (H + 120);
    let d = "";
    for (let x = -40; x <= W + 40; x += 24) {
      const y =
        y0 +
        Math.sin(x / 210 + t * 4.2) * (26 + t * 30) +
        Math.cos(x / 97 - t * 7) * 9 +
        Math.exp(-(((x - 820) / 260) ** 2)) * -90 * Math.sin(t * Math.PI);
      d += `${x === -40 ? "M" : " L"}${x},${Math.round(y * 10) / 10}`;
    }
    return d;
  });
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
    >
      {paths.map((d, i) => (
        <path key={i} d={d} vectorEffect="non-scaling-stroke" strokeOpacity={0.35 + (i % 5) * 0.08} />
      ))}
    </svg>
  );
}
