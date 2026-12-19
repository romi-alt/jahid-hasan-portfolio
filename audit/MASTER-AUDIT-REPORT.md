# Master audit report: Jahid Hasan academic portfolio

| | |
|---|---|
| **Audit date** | 19 December 2026 |
| **Type** | Audit only; no application source was modified |
| **Subject** | Local production static build of the Next.js 16 portfolio (`/home/user/project/out`), the original Google Site, the candidate's CVs and certificates (privately held) |
| **Team perspectives** | UI/UX, frontend, academic web design, PhD admissions, supervisor, science communication, SEO, accessibility and performance, editing, QA |

This report is self-contained. The detailed reports are `00`–`19`. The data lives in `20-MASTER-ISSUE-REGISTER.csv` (46 issues), `21-CONTENT-RECONCILIATION.csv` (48 items) and `22-TEST-RESULTS.csv` (85 rows), with raw evidence in `evidence/` and 131 screenshots in `screenshots/`.

---

## A. Overall website score

| | |
|---|---|
| **Current score** | **73 / 100** (73.1) |
| **Potential target after improvements** | **about 87 / 100** |
| **Audit coverage** | **about 85%** (provisional for SEO and performance until there is a production deployment) |
| **Overall verdict** | **Good, but requires meaningful improvements.** Technically excellent and honest. As a PhD-application instrument it is held back by missing identity links, an unstated doctoral direction, a few unverified claims and a decorative layer that works against academic credibility |

## B. Executive summary

The portfolio is a well-engineered static site:
- 15 routes
- one validated content source feeding the pages, the PDF CV, JSON-LD and BibTeX/RIS
- no horizontal overflow at any of 9 viewports (144 page loads)
- 0 WCAG A/AA axe violations
- Lighthouse 92–98 mobile and 100 desktop for performance, 100 for accessibility and best practices
- 221 of 221 end-to-end tests passing

Content migration from the old Google Site and the CVs is complete: nothing of substance was lost, and the site is unusually careful about what it does *not* claim (no neuro or cell-culture experience, Coursera framed as non-credit, imaGen as participation).

**The weaknesses are mostly about content and positioning, not code:**
1. **Unverified or incomplete facts appear as fact:**
   - funders: UNICEF and the thesis grant name
   - an **untitled** TSB2026 oral presentation promoted as a headline credential
   - a perch project shown as "ongoing" when the candidate's own site says it ended in July 2026
2. **No ORCID or Google Scholar.** The only academic profile is ResearchGate.
3. **The doctoral direction is not stated.** A supervisor cannot answer "what does he want to do in my lab?". Animal breeding and quantitative genetics, which the brief lists as interests, are absent from the positioning.
4. **No checkable evidence of the RNA-seq skills.** There is no abstract, code or figure. The one publication is livestock economics.
5. **The "premium" layer reads as template:**
   - a glass card over the portrait
   - glows and grids
   - a stat strip that displays "2022" and "TSB2026" as figures
   - a pulsing badge and a giant footer wordmark

   The strongest academic benchmarks (Pritchard, Extavour, ETH Animal Genomics) earn credibility through restraint and real evidence instead.
6. **The home page is long:** 10 screens on desktop and 18 on mobile, with content duplicated across pages.

## C. Category scorecard

| Category | Weight | Score | Weighted |
|---|---:|---:|---:|
| Visual design and aesthetics | 12 | 7.5 | 9.00 |
| Academic credibility | 12 | 6.5 | 7.80 |
| Content completeness and accuracy | 12 | 7.5 | 9.00 |
| Research communication | 12 | 7.5 | 9.00 |
| Publication presentation | 10 | 7.0 | 7.00 |
| PhD application effectiveness | 10 | 6.0 | 6.00 |
| Information architecture and usability | 8 | 7.0 | 5.60 |
| Mobile responsiveness | 6 | 8.5 | 5.10 |
| Functional reliability | 5 | 9.0 | 4.50 |
| Performance | 4 | 8.0 | 3.20 |
| Accessibility | 3 | 9.0 | 2.70 |
| Academic SEO | 3 | 6.0 | 1.80 |
| Code quality and maintainability | 3 | 8.0 | 2.40 |
| **Total** | **100** | | **73.1** |

Justifications for each score are in `19-FINAL-SCORECARD.md`.

## D. Issue summary

| Severity | Count |
|---|---:|
| P0 Critical | **0** |
| P1 High | **9** |
| P2 Medium | **14** |
| P3 Low | **23** |
| **Total unique issues** | **46** |

**P1 issues**

| ID | Issue |
|---|---|
| AUD-001 | TSB2026 talk untitled |
| AUD-002 | Perch project status and dates |
| AUD-003 | Unverified funders shown as fact |
| AUD-004 | No ORCID or Scholar |
| AUD-005 | Not deployed; staging metadata (localhost OG URL) |
| AUD-006 | Animal breeding and QG absent from the positioning |
| AUD-007 | Doctoral direction not stated |
| AUD-008 | No checkable research artefact |
| AUD-009 | Photo ownership and consent unconfirmed |

## E. Top 15 improvements (by academic impact, then effort)

| # | Improvement | Issue |
|---:|---|---|
| 1 | Remove or qualify unverified funders in HTML, JSON-LD and the CV | AUD-003 |
| 2 | Title the TSB2026 presentation (authors, abstract); until then remove it from the headline strip | AUD-001 |
| 3 | Confirm and add ORCID; add Scholar if a profile exists | AUD-004 |
| 4 | Add a "Doctoral research interests" section: 2–3 questions, lab types, intake year | AUD-007 |
| 5 | Correct the perch project's status, dates, institution and PI | AUD-002 |
| 6 | Add one checkable artefact: the TSB abstract, a pipeline repository on public data, or a methods figure | AUD-008 |
| 7 | Decide the breeding/QG positioning; if yes, show the breeding coursework as training | AUD-006 |
| 8 | Change the identity label to "Animal transcriptomics and molecular genetics" | AUD-020 |
| 9 | Confirm photograph ownership and consent; remove what is unconfirmed | AUD-009 |
| 10 | Remove the decorative layer (glass, glows, grid, grain, ping, wordmark) and the stat strip | AUD-015, AUD-010 |
| 11 | Shorten the home page to 5 sections; remove duplicated skills and framework | AUD-011, AUD-012 |
| 12 | Put Education in the primary navigation; merge Recognition and Photography | AUD-017, AUD-013 |
| 13 | Use a professional portrait in the hero | AUD-016 |
| 14 | Fix mobile LCP (font preload and fallback) | AUD-033 |
| 15 | Production build on a chosen domain, after explicit approval | AUD-005 |

## F. Missing academic content (from the sources, or needed by supervisors)

**Nothing of substance was lost from the original Google Site or the CVs.** All degrees, projects, the publication, experience, certificates, memberships and lab techniques are present, and the exclusions are deliberate. Still missing or incomplete:
- TSB2026 title, authors and abstract
- climbing perch project: end date and status, host institution, supervisor
- thesis start month (the sources conflict)
- MSc supervisor's name (with permission)
- Jahid's specific contribution to the 2022 article
- ORCID (and Scholar)
- evidence for the funders (UNICEF; the SURC grant name)
- the correct LinkedIn URL
- PhD research questions, target fields and intake year
- a current English-test result
- a professional portrait

## G. Functional test results

| | |
|---|---|
| Matrix rows | 85 |
| **Tests executed** (excluding N/A) | **76** |
| Passed | **69** |
| Failed | **3**: text-only zoom nav (AUD-025); axe best-practice (AUD-023/024); mobile LCP (AUD-033) |
| Partial | **2**: mobile CV in the header; external links behind bot protection |
| Blocked | **2**: Lighthouse SEO on a noindex staging build; field CWV (not deployed) |
| Not applicable | **9**: search, filters, sorting, pagination, contact form, theme switch, certificate download, loading states, contact-form submission |

Also executed:
- existing Playwright suite: **221 passed, 0 failed, 79 skipped** (5 browser projects)
- Vitest: 10/10
- eslint and tsc: clean
- privacy scan: pass

## H. Design verdict

**Does it look like an internationally competitive academic researcher portfolio?** *Mostly yes on execution, no on tone.*

- **In its favour:**
  - the typography (Newsreader/Inter)
  - the palette (contrast 6.5–14.5:1)
  - layout discipline
  - project detail pages
  - accessibility

  These are at or above the level of the 10 benchmarked sites (Harvard Extavour, Cornell Duan, Stanford Pritchard, ETH Animal Genomics, WUR ABG, Roslin GGAB, Cambridge Genetics and Teichmann, and others).
- **Against it:** the visible "premium" devices are exactly the generic patterns the brief warns against:
  - glassmorphism over the portrait
  - radial glows and grid backgrounds
  - a SaaS-style stat strip with non-statistics
  - a pulsing badge
  - placeholder motif tiles
  - a film-grain wordmark footer

  None of the strong benchmarks uses them. They make the site look designed rather than scholarly.

Remove them, use a professional portrait, and the same system would read as calm and credible.

## I. PhD supervisor verdict

**Would a relevant professor investigate further?**

- **A transcriptomics or stress-physiology PI:** *likely yes* (simulated 6.5/10). Pull factors:
  - MSc GPA 4.00
  - a clearly framed thesis question
  - a named RNA-seq toolchain
  - wet-lab experience
  - visible honesty
- **An animal-breeding or quantitative-genetics professor:** *probably not* (4.5/10). Nothing on the site speaks to breeding, and no quantitative-genetics analysis is shown.

**Weakening factors (all perspectives):**
- no ORCID
- an untitled talk
- an off-topic sole publication
- no stated PhD questions or intake
- unverified funders that a careful reader might check

These are simulated reviews, not admission predictions.

## J. Recommended next development session

**Session 01: factual confirmations and accuracy fixes** (`18-IMPLEMENTATION-ROADMAP.md`), preceded by committing the current work (Session 00). In concrete terms:
1. Send Jahid one consolidated questionnaire:
   - TSB2026 title and authors
   - perch status, dates, institution and PI
   - funder evidence
   - mentor period
   - P03 contribution
   - ORCID
   - supervisor name and permission
   - PhD questions and intake year
   - breeding positioning
   - IELTS plan
   - photo consent
2. Immediately, without waiting for answers:
   - remove the unverified funders from the HTML, JSON-LD and CV
   - remove "TSB2026" from the headline strip
   - change the identity label
   - italicise *Anabas testudineus*
3. Then Session 02 (identity and doctoral direction).

## K. Final verification

| | |
|---|---|
| **Application source files modified** | **No.** `git status` shows the same 44 pre-existing entries plus the new untracked `audit/`. `tsconfig.tsbuildinfo` was written by `tsc` and restored byte-for-byte (verified with `cmp`). The e2e output and the Lighthouse raw files were written to the scratchpad, not the project; `test-results/results.json` is unchanged (timestamp 17:47, before the audit) |
| **Existing user changes preserved** | **Yes.** Nothing was committed, pushed, deployed, deleted or reverted |
| **Browser testing completed** | **Yes** for Chromium (full matrix, 144 page loads) and **partial** for Firefox and WebKit (smoke tests plus the existing suite). No physical devices |
| **Source content verification completed** | **Partial.** Google Site (live), CVs and certificates (prior private audit), Crossref, OpenAlex, DOI, Coursera and the conference site were verified. ResearchGate, LinkedIn and the publisher PDF were blocked by bot protection (not bypassed) |
| **Performance testing completed** | **Partial.** Lighthouse lab data on 7 pages × mobile and desktop, plus resource weights. No field data |
| **Audit reports generated** | 20 Markdown reports (`00`–`19`), `MASTER-AUDIT-REPORT.md`, 3 CSVs, `README.md` |
| **Screenshots generated** | 131: desktop 51, tablet 26, mobile 36, issues and states 8, benchmarks 10 |
| **ZIP archive generated** | `audit/JAHID-HASAN-PORTFOLIO-COMPLETE-AUDIT.zip` (see the README for its contents) |
| **Remaining limitations** | No real users, screen readers or physical devices. No field CWV or production SEO (not deployed). Benchmarks unavailable on the day: Peñagaricano (maintenance), UC Davis (Cloudflare), MIT (network) and Copenhagen (404). Supervisor reviews are simulated. Lighthouse had 1–2 valid runs per page (some runs aborted with runtime errors and were discarded) |

---

### Report index

| File | Content |
|---|---|
| 00-EXECUTIVE-SUMMARY.md | One-page summary |
| 01-PROJECT-INVENTORY.md | Stack, routes, components, git state |
| 02-DESIGN-BENCHMARKS.md | 10 benchmarked sites and the synthesised benchmark |
| 03-VISUAL-DESIGN-AUDIT.md | Colour, type, layout, components, AI-pattern table |
| 04-UX-AND-NAVIGATION-AUDIT.md | 5/15/60-second tests, IA, section-by-section scores |
| 05-CONTENT-VERIFICATION.md | Sources, reconciliation summary, discrepancies |
| 06-RESEARCH-AND-PUBLICATIONS-AUDIT.md | Crossref match, publication features, project evidence matrix |
| 07-PHD-SUPERVISOR-REVIEW.md | Five simulated perspectives |
| 08-ACADEMIC-LANGUAGE-AUDIT.md | Correction table and improved sample copy |
| 09-RESPONSIVE-DESIGN-AUDIT.md | Nine-viewport results |
| 10-FUNCTIONAL-QA.md | Full test matrix |
| 11-PERFORMANCE-AUDIT.md | Lighthouse and resource weights |
| 12-ACCESSIBILITY-AUDIT.md | WCAG 2.2 AA results |
| 13-ACADEMIC-SEO-AUDIT.md | Metadata, structured data, discoverability |
| 14-CODE-QUALITY-AUDIT.md | Checks and technical findings |
| 15-PRIVACY-REVIEW.md | Passive privacy review |
| 16-FEATURE-GAP-ANALYSIS.md | Feature classification |
| 17-REDESIGN-STRATEGY.md | Design direction, wireframes, keep/remove/add |
| 18-IMPLEMENTATION-ROADMAP.md | Sessions 00–09 |
| 19-FINAL-SCORECARD.md | Weighted scoring |
