/** Prefixes a root-relative path with the base path ("" normally, "/afcchiropractic" on GitHub Pages). */
export function withBasePath(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH}${path}`;
}
