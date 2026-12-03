import type { NextConfig } from "next";
import { locations } from "./src/lib/locations";
import { services } from "./src/lib/services";
import { conditions } from "./src/lib/conditions";
import { buildLegacyRedirects, legacyPatterns } from "./src/lib/legacy-redirects";

/**
 * 301s from every URL on the old Weebly site, so existing Google rankings and backlinks
 * transfer to the new pages instead of hitting 404s. The table lives in src/lib/legacy-redirects.ts.
 */
const legacy = buildLegacyRedirects({ locations, services, conditions });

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
        poweredByHeader: false,
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "Strict-Transport-Security", value: "max-age=63072000" },
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
                { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
              ],
            },
          ];
        },
        async redirects() {
          return [
            ...Object.entries(legacy).map(([source, destination]) => ({ source, destination, permanent: true })),
            ...legacyPatterns,
          ];
        },
      }),
};

export default nextConfig;
