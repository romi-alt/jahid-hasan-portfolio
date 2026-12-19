# 18 — Implementation roadmap

The sessions are ordered by academic impact. Effort assumes one developer familiar with the codebase. Every session ends with:

```
npm run build && npm run cv:pdf && npm run check:privacy && npm test
```

**Session 00 (prerequisite, about 0.5 h).** Commit the current state on a branch and add CI (lint, typecheck, unit, e2e, privacy). This addresses AUD-022. Also fix the dangling doc references in comments (AUD-029) and the unused `experienceGroups` (AUD-030).

---

### Session 01 — Factual confirmations and accuracy fixes

| | |
|---|---|
| **Objective** | Every visible claim is verified or removed |
| **Issues** | AUD-001, 002, 003, 018, 019, 020, 021, 031, 037, 044 |
| **Dependencies** | Answers from Jahid (questionnaire: `private-source/audit/05-information-needed.md` plus the new items below) |
| **Files** | `src/content/{publications,research,experience,education,profile,awards}.ts`; `src/lib/content-validation.ts` (`fundingVerified`, emphasis) |

**Tasks**
1. Send the questions:
   - TSB2026 title and authors
   - perch status and dates, institution and PI
   - funders
   - mentor period
   - BAU permission
   - P03 contribution
   - IELTS plan
   - supervisor name
2. Remove or qualify unverified funders, including in JSON-LD and the CV.
3. Change the identity label.
4. Italicise binomials.
5. Use a consistent first-person voice.
6. Fix the tutor entry.

**Acceptance**
- Zero unverified facts rendered.
- Discrepancies D01–D22 are closed or explicitly withheld.

**Testing**
- Content validation.
- Grep the build output for "UNICEF" and "Funded by".
- Regenerate the CV PDF.

**Effort.** 3–4 h, plus waiting time for answers.

### Session 02 — Identity and doctoral direction

| | |
|---|---|
| **Objective** | Pass the 60-second supervisor test |
| **Issues** | AUD-004, 006, 007, 008, 042 |
| **Dependencies** | Jahid's ORCID, PhD questions, intake year, breeding decision, and an artefact (abstract or repository) |
| **Files** | `contact.ts`, `profile.ts`, `framework.ts`, `src/app/page.tsx`, `src/app/about/page.tsx`, `CvDocument.tsx` |

**Tasks**
- Add ORCID to the hero, contact, CV and `sameAs`.
- Write a "Doctoral research interests" section (home and About).
- Add a breeding-training tier if confirmed.
- Add an "Outputs" slot to projects.

**Acceptance.** From the home page alone, a reader can state Jahid's intended PhD questions and verify his identity through ORCID.

**Effort.** 4–6 h.

### Session 03 — Design restraint (visual foundations)

| | |
|---|---|
| **Issues** | AUD-010, 014, 015, 016, 026, 043 |
| **Files** | `src/app/globals.css`, `src/app/page.tsx`, `PageHeader.tsx`, `SiteFooter.tsx`, `ProjectTeaser.tsx` |

**Tasks**
- Remove the glass, glow, grid, grain, wordmark and ping.
- Flat buttons.
- Labels ≥ 12 px.
- Prose at 65ch.
- One shadow level.
- Professional portrait slot (asset from Jahid).
- Consistent project card treatment.

**Acceptance**
- No decorative effects remain beyond the token list in 17.
- axe still clean.
- Visual review at 1440 and 390.

**Effort.** 4 h.

### Session 04 — Home and navigation restructure

| | |
|---|---|
| **Issues** | AUD-011, 012, 017, 027, 039, 046 |
| **Files** | `src/app/page.tsx`, `src/lib/navigation.ts`, `SiteHeader.tsx`, a new `src/content/highlights.ts` |

**Tasks**
- Five-section home page, with facts sourced from content.
- Education added to the primary navigation.
- Recognition merged into Education and Experience; Photography moved under About (with redirects or links).
- A mobile CV link in the header.

**Acceptance**
- Home ≤ about 6 screens on desktop and ≤ about 11 at 390 px.
- No academic literals in `page.tsx`.

**Effort.** 5 h.

### Session 05 — Research and publications polish

| | |
|---|---|
| **Issues** | AUD-032, 035, 036, 038, 013, 040 |

**Tasks**
- Teaser fields.
- An abstract disclosure.
- Reorder and shorten the experience page.
- Explain the coursework terms.
- Demote minor recognition items.
- Last-updated date in the footer.

**Effort.** 3 h.

### Session 06 — Accessibility and performance

| | |
|---|---|
| **Issues** | AUD-023, 024, 025, 033, 034, 045 |

**Tasks**
- Masthead inside the header.
- Unique landmark names.
- Container-query navigation.
- Font preload and subsetting, plus a size-adjusted fallback.
- Touch targets ≥ 44 px on coarse pointers.

**Acceptance**
- axe best-practice = 0.
- Mobile LCP ≤ 2.5 s on home and the project pages (median of 3).
- No overflow at 200% text-only zoom.

**Effort.** 4 h.

### Session 07 — Privacy sign-off

| | |
|---|---|
| **Issues** | AUD-009 |

**Tasks**
- Record consent and ownership per image.
- Remove anything unconfirmed.

**Effort.** 1 h, plus Jahid's time.

### Session 08 — SEO, structured data and deployment readiness

| | |
|---|---|
| **Issues** | AUD-005, 028, 041 |
| **Dependencies** | Domain choice and **explicit approval to deploy** |

**Tasks**
- Person `@id`.
- Build for production with the site URL.
- Verify the sitemap (15 URLs), robots, canonicals and absolute OG URLs.
- Rich Results test.
- `curl -I` header check after deployment.

**Acceptance**
- Lighthouse SEO ≥ 95 on the production build.

**Effort.** 2 h.

### Session 09 — Final QA

**Tasks**
- Re-run this audit's scripts (9 viewports, functional matrix, axe, Lighthouse ×3).
- A real screen reader pass (VoiceOver and NVDA).
- A PDF accessibility check.
- Physical phone check.

**Acceptance**
- 0 P1 and 0 P2 issues open.
- Re-score ≥ 85.

**Effort.** 3 h.

**Total.** About 30–35 developer hours, plus Jahid's responses. The order matters: Sessions 01–02 drive most of the score gain.
