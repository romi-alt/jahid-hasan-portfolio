# 09 — Responsive design audit

**Method.** Production static build served locally. Chromium; reduced motion on, so scroll animation does not offset content in full-page captures. 16 routes × 9 viewports = **144 page loads**, each scrolled through to trigger lazy images. Metrics are in `evidence/page-metrics.json`. Full-page screenshots:
- **Every route** at 1440×900, 768×1024 and 390×844.
- **8 key routes** at all 9 viewports: home, research, poultry project, publications, experience, education, contact, about.

| Viewport | Pages | Horizontal overflow | Home height (px) | Smallest text | Standalone targets < 24 px (excl. hidden skip link) |
|---|---:|---:|---:|---:|---:|
| 1920×1080 | 16 | **0** | 9,100 | 11 px | 57 |
| 1440×900 | 16 | **0** | 9,100 | 11 px | 57 |
| 1366×768 | 16 | **0** | 9,095 | 11 px | 57 |
| 1280×800 | 16 | **0** | 9,075 | 11 px | 57 |
| 1024×768 | 16 | **0** | 9,469 | 11 px | 53 |
| 768×1024 | 16 | **0** | 13,262 | 11 px | 42 |
| 390×844 | 16 | **0** | 15,369 | 11 px | 53 |
| 360×800 | 16 | **0** | 15,828 | 11 px | 48 |
| 320×568 | 16 | **0** | 16,297 | 11 px | 48 |

The undersized targets are 20 px tall text links (for example DOI, BibTeX and RIS). See AUD-045.

**Additional checks**

| Check | Result | Evidence |
|---|---|---|
| Landscape phone 844×390 | No overflow | `mobile/component--home-landscape-844x390.jpg` |
| Firefox and WebKit at 1280×800 | All 15 routes load, no page errors | `desktop/home-firefox-1280.jpg`, `desktop/home-webkit-1280.jpg` |
| Existing Playwright suite (Pixel 7 and iPhone 14 emulations) | Passed | `22-TEST-RESULTS.csv` |

## Confirmed: none of these occurred at any tested viewport

- horizontal overflow
- clipped text
- broken grids
- overlapping components, except the intentional "Currently" card overlay
- distorted photographs (aspect ratios are fixed by intrinsic dimensions; CLS = 0)
- fixed elements covering content
- broken timelines
- mis-positioned modals (the lightbox is full-viewport, `h-dvh`)

## Issues found

| ID | Viewport | Issue | Screenshot |
|---|---|---|---|
| AUD-011 | 390×844 (and all mobile sizes) | The home page is 18 screens long (16,297 px at 320×568); the experience page is 13,866 px | `mobile/home--390x844.jpg`, `mobile/experience--390x844.jpg` |
| AUD-015 | 390×844 | The glass "Currently" card covers the lower third of the portrait; the outer arch ring runs almost to the screen edges | `issues/hero-card-over-portrait-390.jpg` |
| AUD-045 | ≤ 768 px | Secondary action links are 20 px tall touch targets | `mobile/publications--390x844.jpg` |
| AUD-026 | All | 11 px eyebrow labels | Every screenshot |
| AUD-025 | 1280×800 with root text at 200% | The desktop navigation overflows by 173 px (the text-only zoom case) | `issues/text-200pct-home-1280.jpg` |
| AUD-039 | 390×844 | CV download is not visible in the header without opening the menu | `mobile/component--hero-above-fold-390.jpg` |
| — | 768×1024 | The hero stacks the portrait below the text (as on mobile), leaving a long first screen; acceptable | `tablet/component--hero-above-fold-768x1024.jpg` |

## Not tested

- Physical devices.
- Real iOS Safari and Android Chrome (only emulation).
- Foldables.
- Windows High Contrast mode.
