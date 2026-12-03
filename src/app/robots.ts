import type { MetadataRoute } from "next";
import { absoluteUrl, isPreview, site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Previews (anything not on the production origin) are closed to crawlers.
  if (isPreview) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: site.url,
  };
}
