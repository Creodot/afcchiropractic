import type { ImageLoaderProps } from "next/image";
import { withBasePath } from "./base-path";

/** Image loader for the static GitHub Pages build: serves files as-is under the base path. */
export default function imageLoader({ src }: ImageLoaderProps): string {
  return src.startsWith("/") ? withBasePath(src) : src;
}
