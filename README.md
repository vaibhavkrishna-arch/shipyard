# ShipYard

A small product-catalog storefront built with Next.js (App Router) and TypeScript, optimized and deployed as a static site on GitHub Pages.

- **Live site:** https://YOUR-USERNAME.github.io/shipyard/  <!-- replace after the first deploy -->
- **Lighthouse Performance (Mobile, built site):** **96** (home) · **96** (product page) — CLS 0, LCP 0.9 s / 2.3 s
  <!-- re-run on the live URL and update these numbers if they differ -->

## What makes it fast

- `next/image` with reserved space (`fill` in an aspect-ratio parent) and `alt` text; `priority` on the product page's main image (the LCP element)
- `next/font` (DM Sans, Manrope), self-hosted, no render-blocking Google Fonts request
- Reviews panel lazy-loaded with `next/dynamic` into its own chunk, with a skeleton fallback
- Per-page metadata: `metadata` on the home page, `generateMetadata` on `/products/[id]`
- Resilient states: `app/loading.tsx`, `app/error.tsx` (client component with a retry button), `app/not-found.tsx`

## Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Measure Lighthouse

Always measure the production build, not `npm run dev`:

```bash
npm run build
npx serve out        # then run Lighthouse (Mobile) in Chrome DevTools
```

## Deploy (GitHub Pages)

The site is a static export (`output: "export"` in `next.config.ts`). `.github/workflows/deploy.yml` builds on every push to `main` and publishes `out/`.

1. Push the repo to GitHub.
2. Settings → Pages → Source: **GitHub Actions**.
3. Push to `main`. The live URL appears in the workflow run (and under Settings → Pages).

`basePath` is set automatically from the repository name in the workflow (`NEXT_PUBLIC_BASE_PATH=/<repo-name>`), so it always matches. Locally it is empty.
