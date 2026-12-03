#!/usr/bin/env bash
# Static build for GitHub Pages (https://creodot.github.io/afcchiropractic/).
# Pages can't run a server, so server-only routes are set aside for the build and restored afterwards.
set -euo pipefail
cd "$(dirname "$0")/.."

SERVER_ONLY=(src/app/api src/app/robots.ts src/app/sitemap.ts src/app/opengraph-image.tsx)
# `instant` is a Cache Components option, which static export can't use.
INSTANT=(src/app/services/[slug]/page.tsx src/app/locations/[slug]/page.tsx src/app/conditions/[slug]/page.tsx)
STASH="$(mktemp -d)"
restore() {
  for p in "${SERVER_ONLY[@]}" "${INSTANT[@]}"; do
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

rm -rf out
GITHUB_PAGES=true pnpm build

# Preview site: keep it out of search results, and let Pages serve the _next folder.
printf 'User-agent: *\nDisallow: /\n' > out/robots.txt
touch out/.nojekyll
