# 01 — Project inventory

Audit date: 19 December 2026. Mode: audit only. No application source file was changed. Every artefact this audit produced is in `audit/`.

## Repository state

| Item | Value |
|---|---|
| Path | `/home/user/project` |
| Git branch | `main` |
| Commits | 1, `fe616a6 Initial commit from Create Next App` |
| Working tree | 44 status entries. All portfolio work is **uncommitted**: modified `package.json`, `src/app/*`, `.gitignore` and `README.md`; untracked `src/components`, `src/content`, `src/lib`, `scripts`, `tests` and `docs`. The template's `AGENTS.md` and `public/*.svg` are deleted. See AUD-022. |
| Project instructions | There is no `AGENTS.md`, `CLAUDE.md` or other agent-instruction file; the template's `AGENTS.md` is deleted in the working tree. |
| Private material | `private-source/` (gitignored): source documents, a private audit, a denylist. This audit reads it but does not copy it. |

## Stack

| Layer | Implementation |
|---|---|
| Framework | Next.js 16.5.3, App Router, Turbopack, `output: "export"` (a static HTML site in `out/`), `trailingSlash: true`, images unoptimised (pre-optimised WebP) |
| UI | React 19.3.1, TypeScript (strict), Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`), lucide-react icons |
| Fonts | `next/font`: Newsreader 400/500, normal and italic (serif headings); Inter (sans body) |
| Data | Typed TypeScript content modules in `src/content/*.ts`, validated at build time with zod plus cross-reference checks (`src/lib/content-validation.ts`, `scripts/validate-content`) |
| CMS or database | None. Content is edited as files (`docs/content-management.md`) |
| Animation | CSS only: `rise` keyframes and a scroll-driven `animation-timeline: view()` lift; no JavaScript animation library |
| Documents | CV PDF generated from `/cv/` with Playwright and pdf-lib (`scripts/generate-cv`); BibTeX and RIS generated from `publications.ts` |
| SEO | Per-page `pageMetadata()` (`src/lib/metadata.ts`); JSON-LD (`WebSite`, `ProfilePage`, `Person`, `ScholarlyArticle`, `ResearchProject`, `BreadcrumbList`); `sitemap.ts` and `robots.ts` gated on `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_ALLOW_INDEXING` |
| Security headers | One source, `scripts/headers/headers.mjs`, generates `vercel.json` and `public/_headers` |
| Privacy | `scripts/privacy-check` combines a regex scan with the private denylist, and runs at build time and in e2e tests |
| Tests | Vitest (2 files, 10 tests); Playwright (5 spec files; Chromium, Firefox and WebKit plus 2 mobile emulations; axe-core) |

## Routes (15 pages, plus 404, sitemap and robots)

| Route | Source | Main components |
|---|---|---|
| `/` | `src/app/page.tsx` (313 lines) | Hero, credentials bar, current research, `ResearchFramework`, project tiles, publication card, methods, journey timeline, photography band, contact panel |
| `/about/` | `src/app/about/page.tsx` | Biography, research direction, interest tiers |
| `/research/` | `src/app/research/page.tsx` | Interest strip, framework, "How I work", project list |
| `/research/[slug]/` ×5 | `src/app/research/[slug]/page.tsx` | Metadata sidebar, overview, question, background, contribution, methods, significance, findings, photographs, related projects |
| `/publications/` | `src/app/publications/page.tsx` | `PublicationEntry` (copy APA, BibTeX, RIS, DOI), conference list |
| `/experience/` | `src/app/experience/page.tsx` | 5 sections, competencies with evidence links, 2 galleries |
| `/education/` | `src/app/education/page.tsx` | Degrees, coursework table, interests, secondary education and IELTS |
| `/recognition/` | `src/app/recognition/page.tsx` | Grouped list, certificate gallery |
| `/photography/` | `src/app/photography/page.tsx` | 4 gallery groups |
| `/cv/` | `src/app/cv/page.tsx` + `CvDocument.tsx` | HTML CV, PDF download, print CSS |
| `/contact/` | `src/app/contact/page.tsx` | Email, copy button, profiles |
| 404 | `src/app/not-found.tsx` | Branded page with links |

## Reusable components (14)

`SiteHeader`, `SiteFooter`, `PageHeader`, `SectionHeading`, `Picture`, `Monogram`, `Motif`, `CopyButton`, `JsonLd`, `Gallery` (lightbox using a native `<dialog>`), `ProjectTeaser` (row and tile variants), `ResearchFramework`, `StatusLabel`, `PublicationEntry` and `CvDocument`.

## Interactive features

| Feature | Notes |
|---|---|
| Mobile menu | Toggle button with `aria-expanded`; Escape closes it |
| Lightbox | Keyboard (←, →, Esc), swipe, zoom, focus return |
| Copy email and copy citation | Clipboard API with a status announcement |
| Downloads | CV PDF, BibTeX, RIS |
| Print styles | For the CV |

There is no search, filtering, sorting, pagination, contact form or theme switch. All are absent by design (see `16-FEATURE-GAP-ANALYSIS.md`).

## Content inventory (from `src/content`)

| Content | Count |
|---|---|
| Projects | 5: thesis (P01), perch (P02), goat RA (P05), COVID paper (P03), whey (P04) |
| Publications | 1, verified |
| Presentations | 1; title unknown (AUD-001) |
| Experience entries | 9 |
| Recognition items | 11 |
| Skill groups | 5, with 28 evidence-linked items |
| Degrees | 4 |
| Graduate course lines | 12 |
| Images | 86 (manifest); WebP in `public/images` |

## Placeholder, incomplete or abandoned items

| Item | Status |
|---|---|
| `presentations[0].title = null` | Rendered without a title (AUD-001) |
| `approvedFindings: []` for P01, P02, P05 and P04 | An honest "no results yet" note is shown instead |
| `experienceGroups` (`src/content/experience.ts:175`) | Unused (AUD-030) |
| Comments pointing to non-existent `docs/content-reconciliation.md` and `docs/publication-verification.md` | Dangling references (AUD-029) |
| `E04` "Dates not specified" | Rendered as is (AUD-037) |
| Lorem ipsum, TODOs or stock imagery | None found (grep) |
