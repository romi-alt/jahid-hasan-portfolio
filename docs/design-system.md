# Design system

A forest-green scientific identity with one biological lime accent. Tokens live in `src/app/globals.css` (`@theme`); Tailwind v4 exposes them as utilities (`bg-forest-900`, `text-leaf`, `bg-paper`, `text-lime`). There is no serif, no navy and no crimson any more.

## Principles
1. **Evidence before decoration.** No progress bars, skill percentages, fake charts, counters or stock imagery. Illustrations are original and always labelled "not research data".
2. **Dark opening, light reading.** Every page opens on a dark forest band (hero, `PageHeader`, CV toolbar, 404) so the floating header always sits on a dark surface; body content reads on paper and white.
3. **Honest status.** Projects carry a visible status label; unverified facts are omitted.
4. **Quiet motion.** Transform-only drift, float and scroll-lift effects, all disabled under `prefers-reduced-motion` (a global rule shortens every animation and transition).
5. **Zoom-safe layout.** Nothing may break at 200% text or 320 px width.

## Colour
| Token | Hex | Use | Contrast |
|---|---|---|---|
| `forest-950` | #071a10 | Deepest surfaces, hero scrim | |
| `forest-900` | #0b2416 | Hero, footer, dark bands, dark buttons | white 16.4:1, lime 12.6:1 |
| `forest-800` / `700` / `600` | #113222 / #1a4530 / #275c41 | Raised dark surfaces, hover | lime on 800 10.7:1 |
| `leaf` / `leaf-dark` | #2f6a43 / #24533a | Links, eyebrows, focus on light | 6.4:1 on white, 6.0:1 on paper |
| `lime` / `lime-bright` | #cdee7e / #dcf6a0 | Accent on dark, primary button, selection | on forest-900 12.6:1 |
| `lime-soft` | #eef6d8 | Pale lime panels, chips | ink 15.7:1 |
| `olive` | #4d6a14 | Lime-family text on light | 6.2:1 on white |
| `paper` / `mist` / `white` | #f5f7f1 / #e8eee3 / #fff | Page, quiet surfaces, cards | |
| `ink` | #0e1c14 | Body text | 16.3:1 on paper |
| `muted` / `subtle` | #4a584f / #5b6a60 | Secondary and tertiary text | 6.9:1 / 5.7:1 |
| `on-dark` / `on-dark-muted` | #c9d6cc / #a8bcae | Text on forest | 10.9:1 / 7.0:1 |
| `line` / `line-strong` | #dde4da / #c3cdbf | Hairlines, borders | decorative |

Utilities `.on-dark` (switches focus ring and chip colours) must wrap any dark surface.

## Typography
- **Manrope** only (variable, self-hosted by `next/font`), `--font-sans`. One family keeps LCP low; there is no serif.
- Scale tokens: `text-hero` clamp(3.4rem to 7.6rem), `text-title` clamp(2.1rem to 3.6rem), `text-lead` clamp(1.25rem to 1.75rem). Eyebrow `.label` 12 px uppercase, tracking 0.14em; `.meta` 13 px.
- Prose measure `.measure` and `.prose-academic`: 56ch, which renders about 71 characters per line.
- Inline emphasis: write `*italic*` in content; `src/lib/rich.tsx` renders `<em>` (scientific names).

## Layout and components
- `container-page`: max 84rem, gutters 1.25 / 2.25 / 3rem.
- **12-column grids** are fine, but their column gap is forced to `min(2.5rem, 2.6vw)` from 768 px (end of `globals.css`) so enlarged text cannot collapse the tracks. Do not add rem gaps larger than this to `grid-cols-12`.
- **Header** (`SiteHeader`): fixed floating capsule. It is translucent forest (70%) over dark pages and turns white (94%) once scrolled or when the menu is open (`data-tone`, `data-scrolled`). Links collapse by the capsule's own width (container query `nav-shell`), not the viewport. A lime CV button stays visible at every width. Active page is the link with `aria-current`; Recognition maps to Experience and Photography to About (`src/lib/navigation.ts`).
- **Hero** (`page.tsx`, `HeroArt`): full-bleed path-traced render with a left/bottom scrim for text; slow drift only without reduced motion.
- **`PageHeader`**: dark band with breadcrumb, title, intro and optional children (use light text colours inside it).
- **Research orbit** (`ResearchOrbit`): four-tab ARIA tab list around a rendered helix. Arrow keys, Home and End move between tabs; the panel shows question, contribution and record. The tick ring is clipped by its section (`overflow-x-clip`).
- **Cards and panels**: radius 12-28 px, soft layered green-tinted shadows (`--shadow-soft`, `--shadow-lift`), `.card-hover` lift.
- **Buttons**: `.btn` with `btn-lime` (primary on dark), `btn-dark` (primary on light), `btn-outline`, `btn-outline-light`. Minimum height 44 px.
- **Disclosures**: galleries and certificates sit in `<details>` so pages stay short; images remain in the HTML.
- **Gallery**: native `<dialog>` lightbox, keyboard/touch navigation, zoom, captions.
- **Picture**: AVIF/WebP at several widths with blur placeholder; lazy except the hero.
- **CV document**: one component renders `/cv/` and the PDF (A4 print CSS).

## Home page structure (six sections)
Hero; Meet the researcher (circular portrait); Research orbit; Featured publication; Academic journey (derived from `src/content/highlights.ts`); Looking ahead and contact.

## Accessibility rules
Skip link; one `h1` per page; landmarks; 2 px focus ring (lime on dark); no colour-only meaning; alt text on every content image; scrollable regions focusable and labelled; `lang="en-GB"`. axe runs on every route in the Playwright suite. Contrast was verified with axe on a translucent header: do not lower the capsule opacity or dim inactive links.
