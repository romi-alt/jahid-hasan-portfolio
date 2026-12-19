# Academic corrections log (Session 01)

Every correction was made **at the content source** (`src/content/*.ts`), so the pages, the HTML CV, the PDF CV and the JSON-LD stay consistent. Unknown facts were omitted, not guessed.

| # | What changed | Why | Source / audit item |
|---|---|---|---|
| 1 | Unverified funders removed from the thesis project (P01) and the whey drinks project (P04); `funding: null` everywhere | No document supports either funder. The overview itself only said "reported as funded". | AUD-003; `src/content/research.ts` |
| 2 | Climbing perch project shown neutrally as "Research project"; "Ongoing" and "Since 2025" removed; claim of a full sampling-to-histology workflow removed | Sources disagree on dates (May 2025-July 2026 vs 06/2025-present); host institution and PI unknown; no output corroborates the workflow | AUD-002 |
| 3 | Identity changed from "Animal Genomics & Comparative Transcriptomics" to "Animal Science & Transcriptomics"; new hero statement | Work is RNA-seq in poultry (plus fish gonad contribution), not genome-level or comparative across species | AUD-020 |
| 4 | TSB2026 no longer a headline credential; listed as a dated conference presentation without a title | Title, authors and abstract are unknown | AUD-001 |
| 5 | Mentor period "September 2023 - September 2024" replaced by "2023 cohort" with the three-day bootcamp described | Twelve months overstated a bootcamp | AUD-018 |
| 6 | Private tutoring entry hidden (`public: false`), dropped from CV | No dates; low academic value | AUD-037 |
| 7 | "Microsoft Office" removed from skills | Not a research method | AUD-012 |
| 8 | Coursework term note added | Thai academic-year trimester labels were unexplained | AUD-038 |
| 9 | Recognition entries carry a `tier`; the page leads with the scholarship and research presentation; certificates sit in a disclosure; CV shows only `inCv` entries | Minor items had the same weight as scholarship | AUD-013 |
| 10 | Breeding exposure described only as training (artificial insemination course, Central Cattle Breeding internship, two graduate breeding courses); breeding/quantitative genetics only as prospective interests | Brief lists these interests; no completed work exists | AUD-006 |
| 11 | Doctoral research interests section on the home page | PhD intent was nearly invisible | AUD-007 |
| 12 | `*italic*` formatter; binomials render in italics | Anabas testudineus was upright | AUD-044 |
| 13 | Person JSON-LD `@id`, referenced from the page schema | Duplicate Person nodes | AUD-028 |
| 14 | P03 summary "I am the third of five authors" | Voice consistency | AUD-031 |
| 15 | "Analysis workflow" steps on the thesis page | Restates the listed methods; no data shown | AUD-008 (partial) |

## Deliberately not changed
- No ORCID, Scholar, LinkedIn or GitHub link was created (AUD-004, Q4, Q12).
- The IELTS result (7.0, November 2023) is shown as recorded with no expiry claim (AUD-019, Q10).
- The portrait is still the authentic field photograph (AUD-016, Q7).
- Thesis start date and supervisor stay off the site (Q8).
