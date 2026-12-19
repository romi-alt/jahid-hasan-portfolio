# 03 — Visual design audit

Target direction: "Premium Oxford editorial × modern scientific research". The site should look calm, credible, minimal and scientifically authentic.

Method: full-page screenshots at 9 viewports (`screenshots/desktop`, `screenshots/tablet`, `screenshots/mobile`); computed styles measured in Chromium (`evidence/page-metrics.json`); a source review of `src/app/globals.css` and components. Ratings are heuristic judgements. They are not user research.

## 6.1 Colour system

| Token | Value | Use | Contrast (declared in the source, confirmed by axe: 0 contrast violations across 32 scans) |
|---|---|---|---|
| navy | #23284a | Headings, primary buttons, dark bands | 13.1:1 on paper |
| accent | #4b5394 | Links, rules, focus rings | 6.5:1 |
| accent-dark | #3a4180 | Eyebrows, small accent text | 8.6:1 |
| ink | #1f2230 | Body | 14.5:1 |
| muted | #545866 | Secondary text | 6.5:1 |
| paper | #f6f5f3 | Page background | — |
| crimson | #8e2a35 | "Published" and "Emerging" markers | 7.6:1 |

**Verdict.** The slate-indigo palette is coherent, restrained and accessible. The reference palette (navy #102B46 and teal #087F78) offers no measurable advantage, so **keep the current palette**. Accent colour is used sparingly and the two status colours (indigo for current work, crimson for published or emerging) carry meaning.

**Problems:**
- **Gradient and glow overuse.** Gradients and glows are applied everywhere: the radial glow plus grid on the hero and on every `PageHeader`, the gradient primary button, gradient top-bars on cards, grain-textured navy bands. Individually they are subtle. Together they produce a template look (AUD-015).
- **Dark bands.** Three dark navy surfaces appear on the home page: the photography band, the contact panel and the footer. The rhythm becomes heavy at the bottom of the page.

## 6.2 Typography

| Element | Measured (1440 px) | Measured (390 px) | Assessment |
|---|---|---|---|
| H1 (home) | Newsreader 92 px / 0.98 | 49.9 px | Elegant, editorial; appropriate scale |
| Lead paragraph | Inter 19 px / 1.63 | 18 px / 1.63 | Very readable |
| Prose (About, projects) | 78–87 characters per line | 31–50 characters per line | Slightly long on desktop (AUD-043) |
| Eyebrow labels | 11–12 px uppercase, +0.14em tracking | same | Too small (AUD-026) |
| Meta | 13 px | 13 px | Fine |

**Pairing.** Newsreader with Inter is a sound editorial pairing, comparable to the suggested Source Serif 4 with Inter. No change is needed.

**Heading hierarchy.** Every page has exactly one H1, and there are no skipped levels on any of the 16 routes at any of the 9 viewports.

**Scientific formatting.** The binomial *Anabas testudineus* is never italicised. The built page contains no `<em>` or `<i>` around it, because the content model stores plain strings (AUD-044).

## 6.3 Layout and spacing

| Measure | Value |
|---|---|
| Container | `max-width: 80rem` (1280 px); padding 20 / 32 / 40 px at <768 / ≥768 / ≥1280 |
| Header height | 73 px (desktop, plus a 26 px masthead strip), 65 px (mobile) |
| Section padding | Typically `py-16` to `py-24` (64–96 px) |
| Home page height | 9,100 px at 1440 (≈10 screens); 13,262 px at 768; 15,369 px at 390 (≈18 screens); 16,297 px at 320 |
| Longest inner page | `/experience/`: 8,530 px at 1440 and 13,866 px at 390 |

**Strengths.**
- Consistent 12-column grids on inner pages: a label column of 4 and a content column of 8.
- Generous but not wasteful white space.
- No overflow at any of the 9 viewports.

**Weaknesses.**
- **Home page.** Eight numbered sections with alternating paper and white bands make a long, monotonous scroll (AUD-011).
- **Experience page.** A 10-image masonry gallery breaks the reading flow mid-page (AUD-036).

## 6.4 Component quality

| Component | Visual | Function | Accessibility | Notes |
|---|---|---|---|---|
| Header and navigation | Good | Good | Good | Education is missing from the primary navigation (AUD-017) |
| Buttons | Good | Good | ≥ 40 px tall | The gradient primary button is slightly glossy for the target direction |
| Cards (publication, framework) | Good | — | — | Cards are justified for the publication. The framework cards duplicate those on `/research/` |
| Project tiles (home) | Mixed | Good | Good | 2 of 4 use a generic motif in place of a photograph (AUD-014) |
| Status pills | Good | — | Text, not colour alone | The pill shape repeats on badges, tags and the "Open" pill. Reduce |
| Credentials bar | Weak | — | dt/dd structure is good | Years styled as statistics (AUD-010) |
| Timeline (home §06) | Good | — | `<ol>` | Clear and honest; it duplicates the CV |
| Coursework table | Good | Scrollable region | Labelled | Duplicate landmark name (AUD-024) |
| Gallery and lightbox | Good | Good (keyboard, swipe, zoom) | Native modal dialog | — |
| Footer | Over-designed | Good | Good | The giant wordmark is decorative (AUD-015) |
| Icons | Restrained | — | `aria-hidden` | Fine |

## 6.5 Generic "AI-generated" design patterns: what to do with each

| Pattern | Present? | Where | Decision |
|---|---|---|---|
| Excessive rounded cards | Moderate | Framework, publication, contact panel, credentials bar | **Refine.** Keep cards for the publication only; use ruled lists elsewhere |
| Unnecessary glassmorphism | Yes | "Currently" card over the portrait | **Replace** with a plain caption below the photograph |
| Excessive gradients and glows | Yes | Hero, every page header, buttons, card top bars | **Remove** from inner page headers; keep a flat navy button |
| Generic SaaS landing layout | Partly | Hero, then an overlapping stat strip | **Restructure** the hero (see 17) |
| Decorative glowing shapes | Yes | Radial glows, grid backgrounds | **Remove** |
| Excessive pill badges | Moderate | Status pills, tags, "Open to doctoral opportunities" | **Refine.** Keep status labels; turn tags into plain text |
| Overuse of icons | No | — | Keep |
| Repetitive identical card grids | Partly | Framework (twice), project tiles | **Refine** |
| Excessive shadows | Moderate | Cards and the hover lift | **Reduce** to one level |
| Unnecessary animation | Mild | Pulsing dot, scroll lift (respects reduced motion) | **Remove** the ping; keep the subtle lift or drop it |
| Oversized hero | No | 92 px H1 is proportionate | Keep |
| Empty marketing language | Low | "Looking closely, outdoors and with others" | **Refine** wording |
| Stock photography | No | All images are the candidate's own (consent pending, AUD-009) | Keep |
| Meaningless statistics | Yes | "2022" and "TSB2026" styled as figures | **Remove** (AUD-010) |
| Artificial scientific decoration | Mild | The barcode-like `Motif` on tiles and headers | **Remove** or use real figures |
| Centred text | No | Left-aligned throughout | Keep |
| Impressive but irrelevant elements | Mild | Footer wordmark, grain texture | **Remove** |

## What to keep, refine or remove

- **Keep:**
  - the palette
  - the Newsreader and Inter pairing
  - left-aligned editorial layout
  - project detail page structure
  - the evidence-linked competencies table
  - honest status labels
  - the dashed "emerging interest" convention
- **Refine:**
  - the hero: a professional portrait, with the caption moved out of the glass card
  - cards (fewer)
  - the eyebrow size
  - tags
- **Remove:**
  - grid and glow backgrounds
  - the footer wordmark and grain
  - the ping animation
  - placeholder motif tiles
  - the stat strip in its current form

## Score

Visual design: **7.5 / 10**. The site is polished, accessible and consistent. The deductions are for the template-like decorative layer, a long home page and placeholder tiles.
