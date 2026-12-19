# Content preservation report

**Method** (`scripts/qa/preserve.mjs`): every text block (headings, paragraphs, list items, table cells, captions, summaries) of all 15 routes on the pre-Session-01 build was normalised and searched for in the combined text of all 15 routes of the new build. Hidden text inside `<details>` counts as present. Raw output: `qa-func/content-preservation-raw.json`.

**Result:** 825 blocks before; **723 found verbatim (87.6%)**; 102 not found verbatim. The 102 were reviewed by hand and fall into the groups below. No block was found that was lost without a reason.

| Group | Blocks | Disposition |
|---|---:|---|
| Old homepage structure and wording (old hero statement, credentials bar, numbered section headings 01-06, project tiles, "Open to doctoral opportunities", old identity line) | ~46 | **Replaced** by the new home; the facts (degrees, GPA, 2022 article, TSB2026, journey) are rebuilt from `highlights.ts` and appear on the new home |
| Unverified funders ("Funding: Suranaree University Research Committee", "reported as funded by UNICEF", "Funded by ..." in the CV) | 6 | **Removed on purpose** (AUD-003) |
| Climbing perch "Ongoing", "Since 2025", full-workflow sentence | 3 | **Removed on purpose** (AUD-002) |
| Identity wording ("Animal genomics - Comparative transcriptomics ...", "Animal Genomics & Comparative Transcriptomics") | ~9 | **Reworded** (AUD-020); the interests still appear as "Gene expression" and related lists |
| Private tutor entry (role, organisation, responsibility, "Dates not specified") | 4 | **Hidden on purpose** (AUD-037) |
| Mentor period "September 2023 - September 2024" | 2 | **Corrected** to "2023 cohort" (AUD-018) |
| Microsoft Office in skill lists | 2 | **Removed on purpose** |
| CV: 2016 database-programming certificate, 2019 photography exhibitions | 2 | **Dropped from the CV only** (`inCv`); both remain on /recognition/ |
| /experience/, /education/, /research/ items whose text is the same but assembled differently (for example "Suranaree University of Technology - School of Animal Technology" now split into role/organisation lines; IELTS row now separate spans; Approaches blurbs reworded) | ~22 | **Same facts, new markup or wording**. Spot-checked: IELTS 7.0 (L 8.0, R 7.0, S 7.0, W 6.5) is still on /education/ and the CV |
| Page intro rewordings (Experience, Contact, Recognition "Research presentations" heading, section nav labels) | ~6 | **Reworded** |

## Photographs
Image count is unchanged: 44 content images (22 photography, 7 research, 6 achievements, 4 laboratory, 4 leadership, 1 profile) in `src/content/generated/images.json`. Galleries on Experience and Recognition are now behind `<details>` disclosures; the images are in the HTML but collapsed by default.

## Routes
All 15 routes build and return HTTP 200 (live matrix "Direct load" rows all pass): `/`, `/research/` + 5 project pages, `/publications/`, `/education/`, `/experience/`, `/recognition/`, `/photography/`, `/about/`, `/contact/`, `/cv/`. The 404 page also renders. `sitemap.xml`, `robots.txt` and the manifest build.

## Caveats
- The comparison is textual. It cannot prove that a changed sentence is better, only that nothing disappeared silently; wording changes were judged by reading.
- External link reachability could not be tested (network policy).
