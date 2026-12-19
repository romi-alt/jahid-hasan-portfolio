# QA report

Every result below was produced by actually running the tools on 19 December 2026, against the static production build (`out/`) served locally with the production security headers and gzip/Brotli compression (`scripts/serve/static-server.mjs`). Nothing here was estimated.

Toolchain: Next.js 16.5.3, Playwright 1.63.0 (Chromium 1243, Firefox 155, WebKit 26.6), axe-core via `@axe-core/playwright`, Vitest, Lighthouse 12.8.2.

## Summary

| Check | Command | Result |
|-------|---------|--------|
| Content validation (schemas + cross-references) | `npm run content:check` (runs before every build) | Pass |
| Lint | `npm run lint` | 0 problems |
| Type check (strict) | `npm run typecheck` | 0 errors |
| Unit tests | `npm run test:unit` | **10 / 10 passed** |
| End-to-end, 5 browser projects | `npm run test:e2e` | **221 passed, 0 failed, 0 flaky, 79 skipped** (re-run after the redesign) |
| Privacy scan of `out/` | `npm run check:privacy` | Pass: 251 files, 18 exact private identifiers plus generic rules |
| CV PDF | `npm run cv:pdf` | 3 pages A4, 137 KB, tagged PDF, selectable text, metadata set |

## End-to-end results by browser

| Project | Passed | Skipped | Failed |
|---------|-------:|--------:|-------:|
| Chromium (desktop) | 59 | 1 | 0 |
| Firefox (desktop) | 37 | 23 | 0 |
| WebKit (desktop) | 36 | 24 | 0 |
| Mobile Chromium (Pixel 7) | 53 | 7 | 0 |
| Mobile WebKit (iPhone 14) | 36 | 24 | 0 |

**Why tests are skipped (all intentional):**
- axe-core accessibility scans run on the two Chromium engines only. The rules check the DOM, not the engine, so repeating them adds nothing.
- Filesystem checks (privacy scan, CSP/OG header check) and the whole-site link crawl run once.
- Clipboard and download assertions run on Chromium, because Playwright can only grant clipboard permission there.
- Touch-swipe runs only on mobile projects; desktop-only interactions skip on mobile.

**What is covered:**
- 15 routes plus the 404 page: HTTP status, a single `h1`, a unique `<title>`, `lang`, no console errors (this also catches CSP violations), and every image loads with alt text.
- WCAG 2.2 A/AA rules (axe) on every route, desktop and mobile.
- Internal link and anchor crawl; external links use https and `rel="noopener"`; unverified profiles never appear.
- Keyboard: skip link, mobile menu (focus trap, Escape, closes on navigation), lightbox (arrows, buttons, zoom, Escape, focus returns to the opener).
- Publications: DOI link, BibTeX and RIS downloads, copy citation. Contact: mailto, copy email, CV download.
- No horizontal overflow at 9 widths from 320 to 1920 px; header, menu and dialog targets are at least 24 px (WCAG 2.2 target size).
- Reduced motion turns off entrance animation.
- Pages are served under the production CSP, and the social card (`/og/og-default.png`) resolves.

## Issues found and fixed during QA

| Issue | Fix |
|-------|-----|
| Lightbox returned focus to the wrong thumbnail after navigating | Focus now returns to the thumbnail that opened it (WAI-ARIA dialog pattern) |
| Coursework table scroll region not keyboard-reachable (axe `scrollable-region-focusable`) | Made focusable, with a labelled region and a visible focus ring |
| Mobile menu unclickable (`backdrop-filter` made the header the containing block) | Menu panel moved outside the header |
| Colour contrast on decorative numerals; link-in-text-block on the CV | New `numeral` token; CV links underlined |
| CV overflowed at 320 px | `overflow-wrap: anywhere` |
| Privacy test hard-coded private identifiers in public code | Exact identifiers moved to a git-ignored private denylist; public code keeps generic rules only |
| CV PDF showed a thesis start year that the sources dispute | Shows "In progress", matching the site |
| Footer navigation test timed out once in Firefox under full parallel load (passed 15/15 when repeated) | Allowed 10 s for that multi-step navigation; full suite re-run clean |
| Mobile Lighthouse LCP 5.9–8.5 s | Lighter fonts (−150 KB preloaded) and compression (see below) |

## Performance: Lighthouse lab data

Home, Research and Publications were re-measured after the premium UI pass (Research mobile is the median of 2 valid runs: one run hit a Lighthouse `NO_NAVSTART` trace error). The other rows come from an earlier run; those pages changed only in styling. Lab data from a single machine (Lighthouse 12.8.2, simulated throttling). **These are not field measurements from real users.** Mobile is the median of 3 runs (Moto G-class emulation, slow 4G); desktop is 1 run (desktop preset).

| Page | Mobile perf | Desktop perf | Accessibility | Best practices | SEO* | Mobile LCP | CLS | Mobile TBT |
|------|---:|---:|---:|---:|---:|---:|---:|---:|
| Home | 91 | 100 | 100 | 100 | 66 | 3.3 s | 0 | 114 ms |
| About | 98 | 100 | 100 | 100 | 66 | 2.3 s | 0 | 96 ms |
| Research | 98 | 100 | 100 | 100 | 66 | 2.3 s | 0 | 107 ms |
| Research detail (thesis) | 96 | 100 | 100 | 100 | 66 | 2.6 s | 0 | 123 ms |
| Publications | 98 | 100 | 100 | 100 | 63 | 2.3 s | 0 | 88 ms |
| Experience | 95 | 100 | 100 | 100 | 66 | 2.7 s | 0 | 125 ms |
| Photography | 94 | 100 | 100 | 100 | 66 | 2.8 s | 0 | 161 ms |
| CV | 98 | 100 | 100 | 100 | 63 | 2.1 s | 0 | 87 ms |

\* **SEO is capped on purpose.** The only failing SEO audit on every page is `is-crawlable`, because staging builds send `noindex` and `Disallow: /`. A production build with `NEXT_PUBLIC_ALLOW_INDEXING=true` removes both. (63 vs 66 reflects audits that don't apply on some pages.)

Raw data: `docs/qa/lighthouse/summary.json` and a full report, `docs/qa/lighthouse/home-mobile.json`.

**Before and after optimisation (mobile):** the first audit gave performance 72–78 and LCP 5.9–8.5 s. In the browser trace, LCP equalled FCP (0.13–0.24 s unthrottled), so the delay came from the simulator counting about 1.1 MB of uncompressed resources on the critical path. Two changes fixed it: static Newsreader weights instead of the variable opsz axis (preloaded fonts about 321 KB → about 170 KB), and compressing text (which every production host does).

**Remaining opportunities:** about 160 KB of unused JavaScript reported (mostly the React/Next runtime that a static Next.js site needs) and about 43 KB of legacy polyfills. Both are framework defaults with limited gains.

## Screenshots

`docs/screenshots/desktop/` (1440 px) and `docs/screenshots/mobile/` (390 px at 2×). Full-page captures of all 15 routes and the 404 page, plus the gallery lightbox and the open mobile menu. Captured with reduced motion, after all lazy images loaded.

## Not tested

- Real devices and assistive technology (VoiceOver, NVDA): only automated checks and keyboard tests were run.
- Field performance on a live host and CDN.
- Live security headers: verify with `curl -I` after deployment.
