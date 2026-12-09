// next/image with `unoptimized` (static export) does not add basePath to local
// `src` paths, so files from /public must be prefixed by hand on GitHub Pages.
export function withBase(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
