import type { NextConfig } from "next";

// GitHub Pages serves a project site under /<repo-name>/. The deploy workflow
// sets NEXT_PUBLIC_BASE_PATH from the repo name, so it can never drift out of
// sync. Locally it is empty, so `npm run dev` still works at http://localhost:3000.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  // Static export has no image server; images are still lazy-loaded with space reserved.
  images: { unoptimized: true }
};

export default nextConfig;
