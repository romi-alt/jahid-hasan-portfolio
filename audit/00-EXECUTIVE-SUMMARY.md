# 00 — Executive summary

**Score: 73 / 100. Good, but requires meaningful improvements.** Potential after the roadmap: about 87. Audit coverage: about 85%.

## What is strong (measured)

| Area | Evidence |
|---|---|
| Engineering | 15 static routes from one validated content source; lint, typecheck, 10/10 unit and 221/221 e2e tests pass |
| Responsiveness | 0 horizontal overflow across 16 routes × 9 viewports |
| Accessibility | 0 WCAG A/AA axe violations in 32 scans; keyboard, dialog and reduced motion verified |
| Performance | Lighthouse mobile 92–98, desktop 100; CLS 0 |
| Accuracy | The publication matches Crossref and OpenAlex exactly; 31 of 48 content items fully transferred; no fabricated claims found |
| Honesty | Neuro and cell culture marked "not yet practised"; Coursera described as non-credit; imaGen listed as participation |

## What holds it back (46 issues: 0 P0, 9 P1, 14 P2, 23 P3)

1. **Unverified or incomplete facts shown as fact.** UNICEF and thesis funders (AUD-003); an untitled TSB2026 talk used as a headline credential (AUD-001); a perch project labelled "ongoing" though the candidate's own site says it ended July 2026 (AUD-002).
2. **No ORCID or Google Scholar** (AUD-004).
3. **The doctoral direction is not stated** (AUD-007). Animal breeding and quantitative genetics are absent from the positioning (AUD-006).
4. **No checkable evidence of the RNA-seq skills** (AUD-008).
5. **Generic decoration.** A glass card over the portrait, glows, a grid, a ping badge, a stat strip of non-statistics, and a wordmark footer (AUD-010, AUD-015). There is also an informal portrait (AUD-016).
6. **Length.** The home page runs to 10 screens on desktop and 18 on mobile (AUD-011). Methods are shown in 4 places (AUD-012).
7. **Mobile LCP** is 3.26 s on home and about 2.7–2.8 s on 3 more pages (AUD-033).
8. **Not deployed.** The staging build is noindex and has a localhost OG URL (AUD-005).

## Next step

Session 00 (commit and CI), then Session 01 (factual confirmations and accuracy fixes), then Session 02 (ORCID and doctoral direction). See `18-IMPLEMENTATION-ROADMAP.md`.
