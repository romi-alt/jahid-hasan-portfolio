# Remaining issues and updated scorecard

## Remaining issues (from `ISSUE-REGISTER-UPDATED.csv`)

**Needs Jahid (7 deferred, 9 partial):** AUD-001 TSB2026 title; AUD-002 perch dates/institution/PI; AUD-004 ORCID/Scholar; AUD-006 and AUD-007 PhD direction and intake; AUD-008 a checkable artefact; AUD-009 photo consent; AUD-016 professional portrait; AUD-018 mentor period; AUD-019 IELTS validity; AUD-021 open source conflicts; AUD-042 SUT email. See `JAHID-CONFIRMATION-QUESTIONNAIRE.md`.

**Needs a decision or deployment:** AUD-005 domain, indexing, canonical and OG URLs (staging stays `noindex`); AUD-035 optional abstract disclosure.

**Engineering, not blocked:**
1. AUD-045: standalone text links (DOI, Conference website, project links) are 19-22 px tall on touch; they pass WCAG 2.2 SC 2.5.8 only via the spacing exception. Add a minimum height on coarse pointers.
2. AUD-012: the conceptual research figure exists on both home (orbit) and /research/ (framework), and methods appear on Home, Experience and the CV by design. Acceptable; revisit if the home grows.
3. CV page: the DOI is printed as a bare URL link (Lighthouse `link-text`), standard for a CV; leave unless it matters.
4. Cross-browser: Firefox, WebKit and mobile WebKit e2e not run this session. Run `npx playwright install firefox webkit && npx playwright test --trace off` on a machine with access and compare with the pre-session baseline of 221 passed / 79 skipped.
5. External-link reachability not checked (network policy).
6. Two lint warnings (unused variable in `scripts/qa/capture.mjs`) and no CI workflow (AUD-022).
7. Research detail (+22%) and About (+17%) pages got longer; consider collapsing sections if page length matters.
8. Real-user checks never performed: screen readers, physical devices, field Core Web Vitals.

## Updated weighted scorecard (self-assessed; the audit's weights and method kept)

Scores move only where this session produced evidence. Scores that depend on Jahid's answers or on deployment are deliberately held back.

| Category | Weight | Audit | Now | Weighted now | Basis |
|---|---:|---:|---:|---:|---|
| Visual design and aesthetics | 12 | 7.5 | 8.5 | 10.20 | New identity; AUD-010, 014, 015, 027 resolved; portrait still casual |
| Academic credibility | 12 | 6.5 | 7.0 | 8.40 | Unverified funders gone; tiers; still no ORCID, titled talk or artefact |
| Content completeness and accuracy | 12 | 7.5 | 8.0 | 9.60 | Neutral perch and mentor wording; open conflicts remain |
| Research communication | 12 | 7.5 | 8.0 | 9.60 | Doctoral interests, breeding-exposure block, workflow steps |
| Publication presentation | 10 | 7.0 | 7.0 | 7.00 | Unchanged: no abstract, untitled talk |
| PhD application effectiveness | 10 | 6.0 | 6.5 | 6.50 | Clearer intent; no intake year or topics yet |
| Information architecture and usability | 8 | 7.0 | 8.5 | 6.80 | Home 6 sections (-24% / -29% height); nav fixed |
| Mobile responsiveness | 6 | 8.5 | 8.5 | 5.10 | Shorter pages, 0 overflow at 320 px; 19-22 px links remain |
| Functional reliability | 5 | 9.0 | 9.5 | 4.75 | 59/70 pass, 0 fail; Firefox/WebKit untested |
| Performance | 4 | 8.0 | 9.5 | 3.80 | Lab: perf 98-100, LCP <= 1.3 s; no field data |
| Accessibility | 3 | 9.0 | 9.5 | 2.85 | axe clean; no screen-reader testing |
| Academic SEO | 3 | 6.0 | 6.5 | 1.95 | `@id` fixed; still staging |
| Code quality and maintainability | 3 | 8.0 | 8.5 | 2.55 | Committed, home derived from content; no CI |
| **Total** | **100** | **73.1** | | **79.1** | |

**Now about 79 / 100** (audit: 73). The remaining gap to the audit's roadmap ceiling (about 87) depends mostly on Jahid's answers and a production deployment, not on more design work: a titled TSB2026 abstract, confirmed ORCID, photo consent, PhD topics, and field performance data.
