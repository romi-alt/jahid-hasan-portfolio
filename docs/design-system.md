# Design system

An original, restrained academic identity. Tokens live in `src/app/globals.css` (`@theme`), and Tailwind v4 exposes them as utilities (`text-navy`, `bg-paper`, `font-serif` and so on).

## Principles

1. **Evidence before decoration.** No progress bars, skill percentages, fake charts, counters or stock imagery.
2. **Reading first.** Serif display type, a generous measure (around 65–75 characters) and a calm palette.
3. **Honest status.** Every project carries a visible status label (ongoing, completed, published).
4. **Quiet motion.** One 600 ms "rise" entrance on page titles only, switched off under `prefers-reduced-motion`.

## Colour

A restrained academic palette: warm-grey paper, charcoal text, deep slate-indigo, one indigo accent, and a muted crimson used only for "Published" and "Emerging interest" markers. It is modelled on the sober palettes of established research-group sites; no institutional colours or marks are used.

| Token | Hex | Use | Contrast |
|-------|-----|-----|----------|
| `navy` | #23284A | Headings, primary buttons, masthead, dark bands, footer | 13.1:1 on paper |
| `navy-soft` | #343A63 | Hover on dark | — |
| `accent` | #4B5394 | Indigo accent: rules, focus rings, arrows | 6.5:1 on paper |
| `accent-dark` | #3A4180 | Eyebrows, small accent text, text links | 8.6:1 on paper |
| `accent-light` | #B9BEE8 | Accent text on navy | 7.9:1 on navy |
| `accent-soft` | #ECEDF5 | Status badges, icon discs | — |
| `paper` | #F6F5F3 | Page background (warm grey) | — |
| `ink` | #1F2230 | Body text | 14.5:1 on paper |
| `muted` | #545866 | Secondary text and metadata | 6.5:1 on paper |
| `line` / `line-strong` | #E2E1DD / #CBCAC5 | Hairlines and borders | Decorative |
| `numeral` | #7B7F8E | Large section numerals (decorative) | 3.7:1 (large text) |
| `crimson` / `crimson-soft` | #8E2A35 / #F5E9EA | "Published" and "Emerging interest" markers | 7.0:1 on crimson-soft |
| `crimson-light` | #B9545E | Decorative rules and dashed borders only | — |

axe-core checks every route for colour contrast in the Playwright suite.

## Typography

- **Newsreader** (serif, 400/500, upright and italic): display, titles and pull questions. Self-hosted through `next/font`, with no request to Google at runtime.
- **Inter** (sans, variable): body, UI and metadata.
- Scale: `text-display` clamp(3rem → 5.75rem), `text-title` clamp(2rem → 3.25rem), and the Tailwind defaults for the rest. Eyebrows are 0.75rem, uppercase, tracking 0.14em, weight 600.
- Performance note: Newsreader was moved from the variable optical-size axis to two static weights. That cut preloaded font weight from about 321 KB to about 170 KB (see `qa-report.md`).

## Layout and components

- `container-page`: max width 72rem, with 1.25rem / 2rem / 3rem gutters.
- 12-column grids; sections are separated by hairlines and numbered "01, 02…" eyebrows (`SectionHeading`).
- **Affiliation masthead:** a slim navy strip above the header (desktop only) with the school, institute and university as plain text. It scrolls away; the header stays sticky.
- **ResearchFramework:** a conceptual figure (environment → gene expression → reproduction & physiology, plus a dashed "emerging interest" node). Driven by `src/content/framework.ts`; every node links to real projects, and the caption states it is not data.
- **Project tiles:** 4-up image tiles (home "Selected research"). Projects without their own photograph get a typographic navy tile with the motif, never a stock image.
- **Approaches** (/research/): laboratory, computational, and reproductive & animal work, listed from the evidence-linked skill groups.
- **PageHeader:** breadcrumb, title, intro and an abstract `Motif` (an expression-track ideogram, aria-hidden).
- **Buttons:** `btn-primary` (navy), `btn-secondary` (outlined) and `btn-ghost`. All have a minimum height of 46 px (WCAG 2.2 target size).
- **Status label:** a tinted pill with a dot (indigo for ongoing or completed, crimson for published), always paired with text.
- **Picture:** WebP at 480/960/1600 px widths with a 16 px blur placeholder. Images are lazy except the hero.
- **Gallery:** a native `<dialog>` lightbox with keyboard, button and swipe navigation, zoom, captions and photographer credit. Focus returns to the thumbnail that opened it.
- **CV document:** one component renders both `/cv/` and the PDF (print CSS: A4, 16 mm margins).

## Premium layer

- **Depth:** radius scale `--radius-sm/md/lg/xl` (4/8/14/22 px) and navy-tinted layered shadows (`--shadow-card`, `--shadow-card-hover`, `--shadow-float`). `.card` and `.card-hover` lift 3 px on hover or focus; `.glass` is a frosted floating surface.
- **Dark surfaces:** `.surface-dark` adds two soft light sources (indigo top-right, crimson bottom-left) and a 7 % film grain (an inline SVG data URI, allowed by the CSP's `img-src data:`). Used for the "Beyond research" band, the contact panel, research-page calls to action, the footer and the typographic project tiles.
- **Backdrops:** `.bg-grid`, a faint graph-paper grid faded with a radial mask, behind the hero and page headers.
- **Hero:** an "Open to doctoral opportunities" pill (from `profile.seekingStatement`), an arched portrait, a frosted "Currently" card linking to the thesis, and a credentials bar of real figures only (MSc GPA, BSc CGPA, the 2022 article, the TSB2026 talk) in lining serif numerals.
- **Buttons:** gradient primary with an inner highlight, a white `btn-light` and a translucent `btn-outline-light` for dark panels. Arrows nudge on hover (`.btn-arrow`).
- **Motion:** `.reveal-scroll` lifts headings, figures and panels 28 px as they enter, using CSS scroll-driven animation (transform only, so contrast never changes). Browsers without support, and anyone with reduced motion, see static content. The header gains a soft shadow once the page scrolls.
- **Footer:** a large faint wordmark (aria-hidden) and a "Back to top" link.

## Accessibility rules baked in

Skip link; one `h1` per page; landmarks; visible 2 px indigo focus rings; no colour-only meaning; alt text for every content image (decorative SVGs are `aria-hidden`); scrollable regions are focusable and labelled; reduced motion is respected; `lang="en-GB"`.
