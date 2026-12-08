# ShipYard

A small product-catalog storefront built with Next.js App Router and TypeScript.

## Run locally

1. Install Node.js (LTS) if it is not already installed.
2. Open this folder in VS Code.
3. Open the terminal in VS Code and run:

   ```bash
   npm install
   npm run dev
   ```

4. Visit http://localhost:3000.

## Verify the production build

```bash
npm run build
```

## Assignment checklist

- [x] Typed `Product` type and eight products in `app/data/products.ts`
- [x] `getProduct(id)` helper
- [x] Reusable `ProductCard` with a typed `product` prop and `next/link`
- [x] Responsive CSS Grid with stable `key={product.id}`
- [x] Dynamic route at `app/products/[id]/page.tsx`
- [x] `getProduct`, `notFound()`, and `generateStaticParams`
- [x] Custom `app/not-found.tsx`

## GitHub submission workflow

Create a **public** GitHub repository named `shipyard`, then connect this local project:

```bash
git init
git add -A
git commit -m "chore: scaffold Next.js app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/shipyard.git
git push -u origin main
```

The assignment asks for the scaffold commit before application code. If you need to preserve that exact history, create the scaffold commit first, then add the `app/data`, `app/components`, product routes, and styling in a second commit.

To submit a Pull Request, create a working branch, push it, and open a PR into `main`:

```bash
git checkout -b feature/product-catalog
git add -A
git commit -m "feat: build product catalog storefront"
git push -u origin feature/product-catalog
```

Then open a Pull Request on GitHub from `feature/product-catalog` into `main`.
