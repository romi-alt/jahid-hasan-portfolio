# 05 — Content completeness and source verification

The full table is in `21-CONTENT-RECONCILIATION.csv` (48 rows).

## Sources checked in this audit (19 December 2026)

| Source | How it was checked | Result |
|---|---|---|
| Original Google Site (8 public pages) | Live crawl in Chromium, read-only, no login | All 8 pages HTTP 200. Text compared with the new site |
| DOCX CV, application PDF (CV and transcript), certificates | Previous forensic audit in `private-source/audit/`. Re-read, not re-published | Used as the reference; no private identifiers are copied into `audit/` |
| Crossref API | `api.crossref.org/works/10.26480/mahj.02.2022.49.53` | **HTTP 200** (the earlier attempts were rate-limited). Metadata matches the site exactly |
| OpenAlex | Works API | Matches. Cited-by count = 1 (not shown on the site, which is correct) |
| doi.org | Resolver | Redirects to the publisher. The publisher returns an anti-bot challenge (HTTP 401) to automated clients, which was not bypassed |
| Coursera verification (×3) | curl | HTTP 200 for all three |
| TSB2026 conference site | curl | HTTP 200 |
| Flickr | curl | HTTP 200 |
| ResearchGate | curl | HTTP 403 (bot protection, respected) |
| LinkedIn | Not attempted again (HTTP 999 previously; ownership unresolved) | Excluded |

## Summary of the reconciliation (48 content items)

| Status | Count |
|---|---:|
| Fully transferred | 31 |
| Partially transferred | 6 |
| Unverified | 2 |
| Intentionally excluded (privacy, unverified, unpublished or third-party) | 7 |
| Inaccessible to automated checks | 1 |
| Missing | 1 (thesis supervisor; deliberately not shown) |
| Incorrect | 0 confirmed |
| Outdated | 1 likely (perch project status, counted under "Partially transferred") |

**Information lost in migration:** none of substance. Every degree, project, publication, experience, certificate, membership and lab technique on the old site and in the CVs is present on the new site. The only exceptions are the deliberate exclusions listed in the CSV.

The new site **adds** items missing from the old site:
- the BAU research assistantship
- the TSB2026 presentation
- the teaching assistantship
- the full coursework
- the MSc scholarship

## Discrepancies that need factual confirmation

| ID | Item | Conflict | Displayed now | Issue |
|---|---|---|---|---|
| D01 | Thesis start | CV 04/2025 vs old site "April 2026" | No date | AUD-021 |
| D02 and D03 | Climbing perch project | CV "06/2025 – present" vs old site "May 2025 – July 2026"; the titles differ | "Ongoing, since 2025" | **AUD-002** |
| D08 | BAU RA dates | DOCX only | Apr 2024 – Feb 2025 | AUD-021 |
| D09 | TSB2026 title | Unknown | Untitled | **AUD-001** |
| D10 | LinkedIn | Two URLs | Hidden | AUD-021 |
| D11 | imaGen "Champion" | CV only; the certificate says participation | Participation | Correctly withheld |
| D20 | Whey project funder | Old site says UNICEF; no document | **"Funding: UNICEF" shown as fact** | **AUD-003** |
| — | Thesis funder name | CV only | "Funded by Suranaree University Research Committee" | **AUD-003** |
| — | Mentor period | 3-day bootcamp vs 12-month span | Sep 2023 – Sep 2024 | AUD-018 |
| D22 | ORCID | Found in an index; not in any source | Hidden | AUD-004 |

## Checks for exaggeration

| Claim on the site | Verdict |
|---|---|
| "MSc GPA 4.00" | Supported by the official transcript |
| "Peer-reviewed article" | The journal is listed by its publisher as peer-reviewed; the article is verified. Acceptable |
| "Oral presentation" | Supported by the DOCX CV and the conference exists. Title unknown |
| Neuroscience and cell culture | Correctly labelled "not yet worked in these areas" ✅ |
| imaGen | Correctly stated as participation, not champion ✅ |
| Coursera | Correctly stated as non-credit, not attendance at the university ✅ |
| "Animal Genomics" identity | Mild overstatement; the work is transcriptomic (AUD-020) |
| Funders | Unverified, shown as fact (AUD-003) |

No fabricated achievements, statistics, gene names, sample sizes or publications were found. The one numerical research detail ("70 farmers… p < 0.05") is quoted from the published abstract and attributed to it.
