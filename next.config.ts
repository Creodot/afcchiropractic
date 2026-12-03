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

/** GitHub Pages build (`GITHUB_PAGES=true`): static export served from /afcchiropractic, no server features. */
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? "/afcchiropractic" : "";

const nextConfig: NextConfig = {
  cacheComponents: !pages,
  partialPrefetching: !pages,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  devIndicators: false,
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_STATIC_DEMO: pages ? "true" : "" },
  ...(pages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
      }
    : {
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
      }),
};

export default nextConfig;
