import { NextResponse, type NextRequest } from "next/server";
import { locations } from "@/lib/locations";
import { services } from "@/lib/services";
import { conditions } from "@/lib/conditions";
import { posts } from "@/lib/blog-posts";

/*
 * Detail pages stream, so an unknown slug would otherwise get the not-found UI with a 200 status (a soft 404).
 * Unknown slugs are rewritten to a path no route matches, which renders the not-found page with a real 404.
 * Server build only: the GitHub Pages export has no server and stashes this file (scripts/build-pages.sh).
 */
const known: Record<string, Set<string>> = {
  locations: new Set(locations.map((l) => l.slug)),
  services: new Set(services.map((s) => s.slug)),
  conditions: new Set(conditions.map((c) => c.slug)),
  blog: new Set(posts.map((p) => p.slug)),
};

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (known[section]?.has(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/__not-found", request.url));
}

export const config = {
  // One segment after the section, optionally followed by the social-image route.
  matcher: ["/(locations|services|conditions|blog)/:slug", "/(locations|services|conditions|blog)/:slug/opengraph-image"],
};
