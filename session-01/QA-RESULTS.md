# QA results: performance, accessibility, regression

All numbers below were produced in this session on the final build (`npm run build`, served from `out/` on localhost). Raw files: `lighthouse/*.json` (local only, in the ZIP), `lighthouse/summary.json`, `qa-func/evidence/*.json`, `screenshots/pass-3/interaction-results.json`.

## Lighthouse 13.9.1 (lab, headless Chromium from the Playwright install, default throttling)

Home, mobile, three runs:

| Run | Perf | A11y | Best practices | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 100 | 100 | 100 | 0.83 s | 0 | 77 ms |
| 2 | 100 | 100 | 100 | 0.82 s | 0 | 81 ms |
| 3 | 100 | 100 | 100 | 0.82 s | 0 | 79 ms |
| **Median / range** | **100 / 100-100** | 100 | 100 | **0.82 s / 0.82-0.83** | 0 | 79 ms |

Other pages (single run each):

| Page | Form | Perf | A11y | BP | SEO | LCP | CLS |
|---|---|---:|---:|---:|---:|---:|---:|
| Home | desktop | 100 | 100 | 100 | 66 | 0.28 s | 0 |
| Publications | desktop | 100 | 100 | 100 | 66 | 0.37 s | 0 |
| Research detail (thesis) | desktop | 100 | 100 | 100 | 66 | 0.36 s | 0 |
| Research | mobile | 98 | 100 | 100 | 66 | 0.84 s | 0 |
| Research detail (thesis) | mobile | 100 | 100 | 100 | 66 | 0.84 s | 0 |
| Publications | mobile | 98 | 100 | 100 | 63 | 0.83 s | 0 |
| Experience | mobile | 100 | 100 | 100 | 63 | 0.99 s | 0 |
| Photography | mobile | 100 | 100 | 100 | 66 | 1.29 s | 0 |
| Contact | mobile | 99 | 100 | 100 | 63 | 0.84 s | 0 |
| CV | mobile | 98 | 100 | 100 | 54 | 0.85 s | 0 |

Lighthouse ran on the build immediately before one last CSS-only change (a 11 px label raised to 12 px); lint, tsc, unit, e2e, axe, overflow and the functional matrix were re-run after it with the same results.

Targets: desktop >= 95 (met), mobile >= 90 (met), accessibility >= 95 (met), best practices >= 95 (met), LCP <= 2.5 s (met), CLS <= 0.1 (met).

**Read with care.** These are lab runs against a local static server, so network latency is minimal; they are not field data and do not predict real-user Core Web Vitals. Mobile LCP is 0.8-1.3 s here against 2.3-3.3 s in the audit (the audit also ran locally, so the comparison is like for like). **SEO scores of 54-66 are expected and deliberate**: `is-crawlable` fails because staging is `noindex, nofollow`; the CV also fails `link-text` because the DOI is printed as its own URL. Both are intentional and not defects.

## Accessibility
- axe-core (WCAG 2 A/AA, 2.1 A/AA, 2.2 AA tags) on 12 routes at 1280 and 390 px: **0 violations**. The Playwright route suite also runs axe on every route and passes.
- axe found real contrast failures on first run (header capsule over pale backdrops); fixed, see executive summary.
- Keyboard, mobile menu focus handling, orbit tabs (Arrow keys, Home, End), native dialog lightbox (focus never lands on content behind it; wrap-around goes through the browser chrome) verified.
- Not covered: screen-reader testing, physical devices.

## Responsive and text-zoom
- No horizontal overflow on 14 routes at 1440, 820, 390 and 320 px.
- Text zoom: `html{font-size:200%}` at 1280 px produces 0 px overflow on /, /research/, /publications/, /education/ (matrix T054). Emulated 200% and 400% reflow (640 and 320 px viewports) on 5 routes: 0 px overflow.
- Reduced motion: no infinite animation runs under `prefers-reduced-motion: reduce`.

## Functional matrix (`scripts/qa/func-s01.mjs`, 70 live checks)
59 pass, 0 fail, 1 partial, 2 blocked, 8 not applicable (search, filters, sorting, pagination, forms, theme switch, certificate download, async loading are not features of a static portfolio).
- Partial T066: external links can be crawled only with network access to those hosts (not available here).
- Blocked T069/T070: Firefox and WebKit smoke tests, browsers could not be downloaded.
- The audit baseline (69/3/2/2/9 of 85 rows) is **not directly comparable**: 15 of its rows were manual or tool-run items (Lighthouse, unit tests, lint, type check, privacy scan, e2e, responsive sweep, console errors, field Web Vitals, contact form, SEO) that this script does not contain. Of the baseline's non-pass rows, header CV on mobile, 200% text resize and axe now pass.
- Two matrix steps were stale and were corrected in the script, not in the site: the coursework table region label, and back/forward timing (a missing wait). The lightbox focus-trap criterion was clarified (focus may wrap through the document, never to inert content).

## Regression suite
| Command | Result |
|---|---|
| `npm run lint` | 0 errors, 2 warnings |
| `npx tsc --noEmit` | pass |
| `npm run test:unit` | 10 passed |
| `npx playwright test --trace off --project=chromium --project=mobile-chromium` | 112 passed, 8 skipped, 0 failed |
| Firefox, WebKit, mobile WebKit projects | not run (browser download blocked) |
| `npm run check:privacy` | pass; `private-source/` absent, so only generic rules were applied |

Test change: one e2e test now opens the Experience gallery disclosure first (see executive summary).
