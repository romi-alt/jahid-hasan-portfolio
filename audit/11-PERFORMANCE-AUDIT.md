# 11 — Performance audit

All figures are **lab data**:
- Lighthouse 12.8.2 run against the production static build on localhost, with gzip and Brotli compression.
- Simulated throttling: the Moto G-class mobile preset and the desktop preset.
- Median of the valid runs (1–2 per page). Lighthouse occasionally aborted with a runtime error; those runs were discarded, never imputed.

There is **no field data** (the site is not deployed), and **no development-server measurements** were used. Raw data: `evidence/lighthouse/summary.json`, `evidence/lighthouse/home-mobile-run1.json` and `evidence/resource-weights.json`.

## Lighthouse (mobile)

| Page | Valid runs | Perf | A11y | BP | SEO* | FCP | LCP | CLS | TBT | Speed Index | Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Home | 1 | 92 | 100 | 100 | 66 | 1.31 s | **3.26 s** | 0 | 98 ms | 1.59 s | 512 KB |
| Research | 1 | 96 | 100 | 100 | 66 | 0.84 s | 2.32 s | 0 | 189 ms | 1.04 s | 381 KB |
| Poultry project | 2 | 95 | 100 | 100 | 66 | 0.83 s | **2.70 s** | 0 | 131 ms | 1.00 s | 443 KB |
| Publications | 2 | 95 | 100 | 100 | 63 | 0.88 s | 2.38 s | 0 | 185 ms | 0.95 s | 378 KB |
| Experience | 2 | 96 | 100 | 100 | 66 | 0.95 s | **2.75 s** | 0 | 88 ms | 1.04 s | 540 KB |
| Photography | 2 | 94 | 100 | 100 | 66 | 0.78 s | **2.79 s** | 0 | 155 ms | 1.04 s | 995 KB |
| Education | 1 | 98 | 100 | 100 | 63 | 0.77 s | 2.27 s | 0 | 103 ms | 0.77 s | 378 KB |

*SEO is 63–66 only because this staging build is deliberately `noindex` (the `is-crawlable` audit fails). See `13-ACADEMIC-SEO-AUDIT.md`.

## Lighthouse (desktop)

Performance 100, accessibility 100, best practices 100 on all 7 pages. LCP 0.55–0.75 s, CLS 0, TBT 2–12 ms.

## Against the targets

| Target | Result |
|---|---|
| Performance ≥ 90 | ✅ 92–98 mobile, 100 desktop |
| Accessibility ≥ 95 | ✅ 100 |
| Best practices ≥ 95 | ✅ 100 |
| SEO ≥ 95 | ⛔ Blocked by the staging noindex; re-measure on the production build |
| LCP ≤ 2.5 s | ❌ **Mobile: home 3.26 s; poultry, experience and photography 2.70–2.79 s.** ✅ Desktop |
| CLS ≤ 0.1 | ✅ 0 everywhere |
| INP ≤ 200 ms | Not measurable without field data. Lab TBT is 88–189 ms, which suggests interactions should be responsive |

## Resource weights (Chromium, cold cache, 1440 px, compressed transfer)

| Page | Requests | Total | JS (files) | CSS | Fonts | Images | HTML |
|---|---:|---:|---:|---:|---:|---:|---:|
| Home | 44 | 579 KB | 127 KB (9) | 11 KB | **225 KB** | 135 KB | 19 KB |
| Research | 35 | 448 KB | 125 KB (8) | 11 KB | 168 KB | 82 KB | 13 KB |
| Experience | 51 | 711 KB | 127 KB (9) | 11 KB | 168 KB | 328 KB | 15 KB |
| Photography | 55 | 868 KB | 125 KB (8) | 11 KB | 168 KB | 504 KB | 12 KB |
| Contact | 36 | 409 KB | 125 KB (8) | 11 KB | 168 KB | 43 KB | 8 KB |

## Diagnosis

1. **The mobile LCP element on home is the serif wordmark in the header** (`header#site-header … span.font-serif`). The text is ready early, but it paints in Newsreader only once the font file arrives. Lighthouse also reports about 240 ms of render-blocking CSS (a single stylesheet; this is expected). → AUD-033.
2. **Fonts are the largest single cost after images:**
   - 168–225 KB per page, including Newsreader italic files (4 faces) used only for a few italic lines.
   - Subsetting, or dropping unused faces, should cut this substantially.
3. **JavaScript.**
   - About 125 KB compressed: the React and Next runtime for three small client components (header, gallery, copy button).
   - Lighthouse estimates 25 KB of unused JavaScript.
   - Not a problem at current TBT, but it is the floor for every page (AUD-034).
4. **Images:**
   - Pre-optimised WebP with `srcset` and intrinsic dimensions (CLS 0).
   - `loading="lazy"` below the fold.
   - The Lighthouse "responsive images" saving is only 15 KB.
   - Photography is the heaviest page (995 KB mobile), which is acceptable for a gallery.
5. **Not present:**
   - heavy animation libraries (CSS only)
   - data fetching (static)
   - hydration errors (no console errors across 144 loads)
   - duplicate requests

## Recommendations (in order)

1. Preload the above-the-fold Newsreader weight, and use a size-adjusted fallback or `font-display: optional` for the wordmark (AUD-033).
2. Remove unused font faces and subset to Latin.
3. Optional: lazy-load the Gallery client component.
4. After deployment, collect field Core Web Vitals (CrUX or a privacy-respecting RUM) before drawing conclusions about INP.
