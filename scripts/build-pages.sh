#!/usr/bin/env bash
# Static build for GitHub Pages (https://creodot.github.io/afcchiropractic/).
# Pages can't run a server, so server-only routes are set aside for the build and restored afterwards.
set -euo pipefail
cd "$(dirname "$0")/.."

SERVER_ONLY=(src/app/api src/proxy.ts)
# robots.txt, sitemap.xml and the Open Graph images are exported as static files, which needs an explicit `force-static`.
# That option can't live in the source: the server build uses Cache Components, which rejects it.
FORCE_STATIC=(src/app/robots.ts src/app/sitemap.ts src/app/opengraph-image.tsx src/app/{locations,services,conditions,blog}/[slug]/opengraph-image.tsx)
# `instant` is a Cache Components option, which static export can't use.
INSTANT=(src/app/services/[slug]/page.tsx src/app/locations/[slug]/page.tsx src/app/conditions/[slug]/page.tsx src/app/blog/[slug]/page.tsx)
STASH="$(mktemp -d)"
restore() {
  for p in "${SERVER_ONLY[@]}" "${INSTANT[@]}" "${FORCE_STATIC[@]}"; do
    if [ -e "$STASH/$p" ]; then rm -rf "$p"; mkdir -p "$(dirname "$p")"; mv "$STASH/$p" "$p"; fi
  done
  rm -rf "$STASH"
}
trap restore EXIT
for p in "${SERVER_ONLY[@]}"; do mkdir -p "$STASH/$(dirname "$p")" && mv "$p" "$STASH/$p"; done
for p in "${INSTANT[@]}"; do
  mkdir -p "$STASH/$(dirname "$p")" && cp "$p" "$STASH/$p"
  grep -v '^export const instant = false;$' "$STASH/$p" > "$p"
done

for p in "${FORCE_STATIC[@]}"; do
  mkdir -p "$STASH/$(dirname "$p")" && cp "$p" "$STASH/$p"
  printf '\nexport const dynamic = "force-static";\n' >> "$p"
done

rm -rf out
GITHUB_PAGES=true pnpm build

# Pages can't issue 301s, so every old-site URL gets a redirect stub page (see src/lib/legacy-redirects.ts).
NEXT_PUBLIC_STATIC_DEMO=true node --no-warnings scripts/legacy-redirects.mjs out

# Pages picks the Content-Type from the extension, so each generated social image also gets a .png copy, and the
# <meta> tags and JSON-LD that crawlers read point at it. The React payload is left untouched: it is length-prefixed.
find out -type f -name opengraph-image -exec cp {} {}.png \;
find out -type f -name '*.html' -exec perl -0pi -e 's{(<meta [^>]*>|<script type="application/ld\+json">.*?</script>)}{(my $t = $1) =~ s#/opengraph-image/?(?=[?"])#/opengraph-image.png#g; $t}gse' {} +

# Let Pages serve the _next folder. (Search engines are kept out of the preview by the noindex robots
# meta tag on every page; a robots.txt under a sub-path is not read by crawlers.)
touch out/.nojekyll
