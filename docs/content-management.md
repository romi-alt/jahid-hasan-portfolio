# Content management

All content is typed data in `src/content/`. Pages, the CV page, the CV PDF, structured data (JSON-LD) and citations are generated from these files. Edit the data, never the page components.

| File | Controls |
|------|----------|
| `profile.ts` | Name, designation, affiliation, hero introduction, research interests (primary / secondary / emerging), biography, future direction |
| `contact.ts` | Public email, optional institutional email (`showInstitutional`), verified profiles. Only add a profile after ownership is confirmed. |
| `research.ts` | Projects: title, status, period, question, background, contributions, methods, `approvedFindings`, gallery, publications |
| `publications.ts` | Journal articles (with `candidateAuthorIndex` for highlighting) and conference presentations |
| `experience.ts` | Research, teaching, training, mentoring and leadership roles |
| `education.ts` | Degrees, graduate coursework, language tests |
| `skills.ts` | Skill groups. **Every item needs `evidence` ids** (project slug, experience id, course code or presentation id). |
| `awards.ts` | Recognition, grouped (scholarship, presentation, course, participation, photography…) |
| `photography.ts` | Photography intro and groups |
| `framework.ts` | The research-framework figure (home and /research/): nodes, status, linked project slugs, caption |

## Rules enforced by the build

`npm run content:check` runs automatically before every build, and fails the build when:
- a field is missing or has the wrong type (zod schemas in `src/lib/content-validation.ts`);
- a skill's evidence id, a project's gallery image or a related-project link points to something that doesn't exist;
- slugs or ids are duplicated.

The unit tests also block progress percentages and an unverified "champion" claim, and check that no private identifiers appear.

## Common tasks

**Add results to a project** (only after they are public through a thesis, abstract or paper): add sentences to that project's `approvedFindings` and link the output in `publications`. The page then shows them instead of `findingsNote`. Never add unpublished sample sizes, gene names or statistics.

**Add a publication:** add an entry to `publications` with its DOI, then run `npm run citations` (this also runs automatically on build). BibTeX and RIS files are written to `public/citations/`.

**Fill in the TSB2026 title:** set `title` (and authors) on the `tsb2026-oral` entry in `publications.ts`.

**Add a profile (ORCID, LinkedIn, GitHub):** add it to `contact.ts` under `profiles`. It then appears on /contact/, in the footer and in the Person JSON-LD `sameAs`.

**Add or replace images:**
1. Put the original in `private-source/original-images/` (never in `public/`).
2. Add an entry to `scripts/optimize-images/assets.mjs` with an id, category, descriptive alt text, caption and placement.
3. Run `npm run images`. This writes WebP sizes to `public/images/` and updates `src/content/generated/images.json`.
4. Reference the id from a project `gallery` or another content file.

Before publishing an image, make sure it has no identifiable people without consent, no ID numbers or personal data, no unpublished research data, and no stock or third-party media.

**Regenerate the CV PDF and the social card** after content changes:

```bash
npm run build && npm run cv:pdf && npm run og && npm run build
```

(`og` reads fonts from the built site; the second build copies the new PNG into `out/`.)
