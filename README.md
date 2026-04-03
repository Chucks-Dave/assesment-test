# Market Atlas

A take-home submission for the Checkit Frontend Engineer assessment.

Market Atlas is a small content explorer built with Next.js App Router, TypeScript, and Tailwind CSS. It uses the DummyJSON products API to deliver a browsable catalog with server-rendered listing pages, shareable URL-driven filtering, infinite scrolling results, and dynamic detail pages.

## API Choice

I chose **DummyJSON Products** because it provides:

- A stable free public API with no key requirement
- Images, category data, pricing, rating, and stock metadata out of the box
- Enough records to justify infinite scrolling, filtering, and detail pages

## Setup

1. `git clone <repo-url>`
2. `cd frontend-assessment-your-name`
3. `npm install`
4. `npm run dev`

The app runs on `http://localhost:3000`.

## Scripts

- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm test`

## Architecture Decisions

### App Router and rendering model

- The listing page lives at `/` and reads `searchParams` on the server, which keeps search and category state shareable.
- The detail page lives at `/products/[id]` and fetches product data in a Server Component.
- Route-level `loading.tsx`, `error.tsx`, and `not-found.tsx` files are used instead of ad hoc inline loading/error branches.

### Data layer

- External requests are isolated in `lib/dummyjson.ts` and `lib/products.ts`.
- Shared shapes live in `types/product.ts`.
- Components never call `fetch()` directly.
- I fetch the full lightweight product catalog once using DummyJSON `limit=0` with `select=` fields, then apply search and category filtering locally on the server.

This choice trades a slightly larger cached catalog payload for much simpler combined filtering logic and fully shareable URL state.

### Component structure

- `components/product-filters.tsx` handles debounced URL updates
- `components/product-card.tsx` renders the responsive listing cards
- `components/infinite-product-grid.tsx` owns progressive batch loading for the listing
- `components/product-image.tsx` wraps `next/image` and provides graceful fallbacks
- `components/review-list.tsx` keeps detail-page review markup isolated

## Performance Optimizations

The submission implements more than three of the requested optimizations:

### 1. `next/image`

- All product imagery uses `next/image`
- Every image has explicit `width` and `height`
- The first four listing cards and the detail hero image use `priority`
- Broken or missing remote images fall back to a generated SVG placeholder

### 2. `next/font`

- The UI uses `Fraunces` and `Space Grotesk` via `next/font/google`
- This avoids layout shift from late font swaps and keeps typography self-hosted/optimized

### 3. Cached server fetches with revalidation

- Catalog and detail requests use `cache: "force-cache"`
- Catalog and product detail data use `next.revalidate` with a one-hour TTL
- Category data uses a longer 24-hour TTL because it changes less often

### 4. Request memoization through React `cache`

- Shared fetchers are wrapped with React `cache`, which avoids duplicate product/category requests within a render pass
- This is especially useful for the detail route where metadata and page rendering both depend on the same product record

## Features Implemented

- Server-rendered listing page
- 24-item responsive grid
- Card UI with image fallback and multiple metadata fields
- URL-driven search with 400ms debounce
- Category filter
- Infinite scrolling list with progressive batch loading
- Dynamic detail page with breadcrumb navigation
- Metadata generation for detail pages including `og:image`
- Route-level loading skeletons
- Friendly error boundary
- Dedicated empty state
- Two focused component tests with Vitest + React Testing Library

## Testing

Included tests cover:

- Debounced URL updates in the filter toolbar
- Progressive reveal behavior in the infinite result grid

Run them with:

```bash
npm test
```

## Trade-offs and Known Limitations

- I did not wire a Cloudflare Workers deployment inside this repo. The implementation is platform-friendly and can be deployed to Vercel immediately; with more time I would add OpenNext Cloudflare setup for the preferred hosting target.
- Combined search + category filtering is done against a cached local server-side catalog slice instead of delegating all filtering to the upstream API. I chose that because DummyJSON does not expose a clean combined search-and-category query path for this exact UX.
- Infinite scrolling keeps the browsing flow smoother, but it does mean scroll position itself is not encoded in the URL.

## Bonus Tasks Attempted

No bonus tasks were implemented in this pass.

If I had more time, I would prioritize:

1. OpenNext Cloudflare Workers deployment with cache-aware response headers
2. A Suspense-streamed server sub-section for the detail route
3. An accessibility audit with documented fixes

## Deployment Notes

Recommended live submission path:

- Deploy to Vercel for the final live URL if speed/risk is the priority
- Deploy to Cloudflare Workers via OpenNext if you want the preferred-hosting bonus path

## Submission Checklist

- Public GitHub repo
- Live deployment URL
- Short note on what to tackle with 2 more hours
