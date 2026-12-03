import { locations, type Location } from "./locations";

/** Geocoded clinic coordinates (OpenStreetMap / Nominatim). */
export const coords: Record<string, [number, number]> = {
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

export const cities: [string, number, number][] = [
  ["Glendale", 33.5387, -112.186],
  ["Scottsdale", 33.494, -111.926],
  ["Tempe", 33.4255, -111.94],
  ["Chandler", 33.3062, -111.8413],
  ["Queen Creek", 33.2487, -111.6343],
];

/** Same bounds and equirectangular projection used to draw /map/valley-freeways*.svg (1000 × 513). */
const W = -112.78;
const E = -111.24;
const S = 33.08;
const N = 33.74;
export const pos = (lat: number, lng: number) => ({
  left: `${((lng - W) / (E - W)) * 100}%`,
  top: `${((N - lat) / (N - S)) * 100}%`,
});

const distance = ([a, b]: [number, number], [c, d]: [number, number]) =>
  Math.hypot(a - c, (b - d) * Math.cos((a * Math.PI) / 180));

export function nearestClinic(lat: number, lng: number, among: Location[] = locations): string {
  const me: [number, number] = [lat, lng];
  return among.reduce((a, b) => (distance(me, coords[a.slug]) <= distance(me, coords[b.slug]) ? a : b)).slug;
}
