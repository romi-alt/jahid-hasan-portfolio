# 12 — Accessibility audit (WCAG 2.2 AA)

**Automated checks:**
- axe-core (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` and `best-practice`) on 16 routes, including the 404 page, at 1440 px and at 390 px (mobile): **32 scans**. Results: `evidence/axe-results.json`.
- Lighthouse accessibility: 100 on all audited pages.

**Manual and scripted checks.** Keyboard, focus, skip link, dialog, reduced motion, text resize, text spacing, reflow and target size (see `10-FUNCTIONAL-QA.md`).

**Not done:**
- No real screen reader sessions (NVDA, JAWS, VoiceOver, TalkBack).
- No testing by disabled users.

## Confirmed failures of WCAG 2.2 AA success criteria

**None found.**

## Confirmed best-practice problems (not SC failures)

| Rule | Where | Issue |
|---|---|---|
| axe `region` | Desktop masthead strip on every page | AUD-023 |
| axe `landmark-unique` | `/education/` coursework region | AUD-024 |

## Items requiring manual verification

| Item | SC | Why manual | Status |
|---|---|---|---|
| Contrast of text over gradients, photographs and the glass card | 1.4.3 | axe marked 1,125 nodes "incomplete" (it cannot compute contrast over gradients or images). Declared token contrasts are 6.5:1 to 14.5:1 | Spot-check the glass card and the dark bands with a picker |
| Target size of 20 px-tall text links | 2.5.8 | Probably passes through the spacing exception. Not measured against every neighbour | AUD-045 (usability) |
| Text-only zoom | 1.4.4 | Met through browser zoom. Text-only zoom at ≥ 1024 px breaks the navigation | AUD-025 |
| CV PDF accessibility (tags, reading order) | 1.1.1, 1.3.1 (PDF techniques) | The PDF is tagged: the catalogue contains /StructTreeRoot, /MarkInfo, /Lang and /Outlines (checked with pypdf). The reading order was not verified with a PDF checker | Verify with PAC 2024 or Acrobat |
| Screen reader announcement of the lightbox counter and the copy status | 4.1.3 | `aria-live` is present, but the announcement was not heard in a real screen reader | Test with VoiceOver and NVDA |
| Meaningful alt text | 1.1.1 | All images have alt text (0 missing across 144 loads). Quality was reviewed on a sample only | Review the gallery captions |

## Passed checks (evidence)

| Area | Result |
|---|---|
| Keyboard | All interactive elements are reachable. Tab order: skip link → brand → nav → CV → hero CTAs → … (T037) |
| Focus visible | 2 px indigo outline with an offset (T036, `screenshots/issues/focus-ring-nav-1440.jpg`) |
| Skip link | Visible on focus; moves to `#main` (T035, `screenshots/issues/skip-link-focused-1440.jpg`) |
| Headings | Exactly one H1 per page; no skipped levels (144 loads) |
| Landmarks | header, nav (Primary, Mobile, breadcrumb, On this page), main, footer |
| Modal dialog | Native `<dialog>` modal: background inert, Esc closes, focus returns to the opening thumbnail (T041–T046) |
| Mobile menu | `aria-expanded` and `aria-controls`; Esc closes and returns focus; toggle ≥ 44 px (T047–T050) |
| Reduced motion | Scroll animation and ping disabled under `prefers-reduced-motion` (T053) |
| Reflow at 320 px | No horizontal scroll on any page (T056) |
| Text spacing (1.4.12) | No overflow with the WCAG spacing overrides (T055) |
| Links | Descriptive text; external links say "(opens in a new tab)" |
| Language | `lang="en-GB"` |
| Publication metadata | Semantic `<article>`, `<cite>`, and DOI as a link with its full text |
