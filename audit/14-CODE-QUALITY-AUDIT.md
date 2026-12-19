# 14 — Code quality and maintainability

## Checks executed (non-destructive)

| Check | Command | Result |
|---|---|---|
| Lint | `npx eslint .` | ✅ Exit 0, no warnings |
| Type check | `npx tsc --noEmit` | ✅ Exit 0 (the incremental `tsconfig.tsbuildinfo` was restored afterwards) |
| Unit tests | `npx vitest run` | ✅ 10 of 10 (content validation, citations) |
| E2E | `npx playwright test --trace off` (results written outside the project) | ✅ 221 passed, 0 failed, 79 skipped |
| Privacy scan | `node scripts/privacy-check/run.mjs` | ✅ 251 files, 18 identifiers |
| Production build | **Not re-run.** The existing `out/` was newer than every source file (verified with `find -newer`), and rebuilding would rewrite generated files in `public/` | — |
| `any` usage | grep | 0 |
| Client components | `"use client"` | 3 (SiteHeader, Gallery, CopyButton); everything else is a server or static component ✅ |

## Architecture assessment

**Strengths.**
- Typed content modules with zod validation and cross-reference checks, so a broken slug, evidence ID or image fails the build.
- One data source feeds the HTML pages, the PDF CV, JSON-LD and BibTeX/RIS.
- The headers come from a single source.
- A privacy scanner runs at build time.
- Strict TypeScript.
- Small components (the largest is `page.tsx`, 313 lines).
- Images have intrinsic dimensions.
- Docs exist for content management, the design system and deployment.

**Maintainability for Jahid.**
- Adding a publication, project or certificate means editing one TypeScript object. The README and `docs/content-management.md` explain how.
- This is fine for a technically comfortable user. It is a barrier for a non-developer, because TypeScript syntax errors fail the build.
- A headless CMS is **not** recommended. A Markdown or YAML front-matter layer would be the lightest improvement, but it is optional.

## Findings

| ID | File (lines) | Component | Current | Problem | Impact | Fix | Complexity |
|---|---|---|---|---|---|---|---|
| AUD-046 | `src/app/page.tsx` 36–55, 208 | Home credentials and journey | Literal GPA, years and titles | Duplicates the content modules | Drift between the home page and the CV | Derive from content | S |
| AUD-012 | `src/app/page.tsx`, `research/page.tsx`, `experience/page.tsx` | Skills lists ×4 | Re-rendered separately | Duplicate UI | Longer pages and more maintenance | One canonical component | S |
| AUD-030 | `src/content/experience.ts:175` | `experienceGroups` | Unused export (01, 02, 03, 05) | Dead code; the page hard-codes the section list | Confusing | Use it or delete it | XS |
| AUD-029 | `profile.ts:3`, `contact.ts:4`, `research.ts:9`, `publications.ts:5` | Comments | Point to `docs/content-reconciliation.md` and `docs/publication-verification.md` | Those files do not exist | Maintainer confusion | Update the paths | XS |
| AUD-003 | `research/page.tsx:102`, `research/[slug]/page.tsx:61,68`, `CvDocument.tsx:71` | Funding rendering | Renders any `funding` string as fact | No verification flag in the schema | Unverified claims | Add a `fundingVerified` field and render only when true | XS |
| AUD-044 | `content-validation.ts` (schema) | Text fields | Plain strings | No inline emphasis for binomials | Formatting | A minimal `*italic*` formatter | S |
| AUD-028 | `layout.tsx`, `page.tsx` | JSON-LD | Two Person nodes | No `@id` | SEO | Add `@id` | XS |
| AUD-025 | `SiteHeader.tsx` | Navigation breakpoint | `lg:` viewport switch | Breaks under text-only zoom | Accessibility edge case | Container query or wrap | S |
| AUD-022 | `.git` | Version control | 1 template commit; all work uncommitted | Risk of loss; no CI | High if the machine is lost | Commit on a branch and add CI | XS |
| — | `src/app/layout.tsx:22` | `metadataBase` undefined without `SITE_URL` | Next falls back to `localhost:3000` for OG URLs | Correct only after a production build | AUD-005 | Fail the production build when `ALLOW_INDEXING` is set without `SITE_URL` (already gated), and add a test asserting an absolute https OG URL | XS |

**Not found:**
- build warnings
- lint errors
- unused imports (eslint clean)
- missing error handling (no runtime data fetching)
- inappropriate backend
- excessive dependencies (5 runtime dependencies)

**Loading and empty states.** Not applicable to a static site. There is a 404 page.

**Score: 8 / 10.**
