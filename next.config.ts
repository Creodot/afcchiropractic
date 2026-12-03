import type { NextConfig } from "next";
import { locations } from "./src/lib/locations";
import { services } from "./src/lib/services";
import { conditions, legacyConditionRedirects } from "./src/lib/conditions";

/**
 * 301s from every URL on the old Weebly site, so existing Google rankings and backlinks
 * transfer to the new pages instead of hitting 404s.
 */
const legacy: Record<string, string> = {
  "/index.html": "/",
  "/about-afc.html": "/about",
  "/our-approach.html": "/about",
  "/our-story.html": "/about",
  "/afc-gives-back.html": "/about",
  "/myths-debunked.html": "/about",
  "/take-a-tour.html": "/about",
  "/our-team.html": "/team",
  "/our-services.html": "/services",
  "/clinic-locations.html": "/locations",
  "/appointments.html": "/book",
  "/patient-portal.html": "/book",
  "/insurance-coverage.html": "/insurance",
  "/careers.html": "/about",
  "/privacy-policy.html": "/",
  "/terms--condtions.html": "/",
  ...Object.fromEntries(locations.map((l) => [l.oldPath, `/locations/${l.slug}`])),
  ...Object.fromEntries(services.flatMap((s) => s.oldPaths.map((p) => [p, `/services/${s.slug}`]))),
  ...Object.fromEntries(conditions.map((c) => [c.oldPath, `/conditions/${c.slug}`])),
  ...legacyConditionRedirects,
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      ...Object.entries(legacy).map(([source, destination]) => ({ source, destination, permanent: true })),
      // Provider bio pages (e.g. /ryan-sculley-dc.html) → team page
      { source: "/:name(.*-(?:dc|pa|pa-c|pa-c-rd)).html", destination: "/team", permanent: true },
      { source: "/afc-blog/:path*", destination: "/conditions", permanent: false },
      { source: "/afcgotmyback/:path*", destination: "/conditions", permanent: false },
    ];
  },
};

export default nextConfig;
