# 19 — Final scorecard

**Weighted contribution** = score/10 × weight. Unavailable evidence was not counted as success: field Core Web Vitals, real users, screen readers and production SEO are all excluded.

| Category | Weight | Score /10 | Weighted | Evidence | Deductions | To reach 10/10 |
|---|---:|---:|---:|---|---|---|
| Visual design and aesthetics | 12 | 7.5 | 9.00 | 144 screenshots; coherent palette and type; 0 overflow | Template-like decorative layer (AUD-015); stat strip (AUD-010); placeholder tiles (AUD-014); casual portrait (AUD-016) | Apply the restraint plan in 17; professional portrait |
| Academic credibility | 12 | 6.5 | 7.80 | Verified publication (Crossref + OpenAlex); verified Coursera; honest labels | Untitled talk (AUD-001); no ORCID (AUD-004); unverified funders (AUD-003); no checkable artefact (AUD-008) | ORCID; titled talk; remove unverified claims; one artefact |
| Content completeness and accuracy | 12 | 7.5 | 9.00 | 48-item reconciliation: 31 fully transferred, 0 confirmed incorrect | Perch status (AUD-002); mentor period (AUD-018); open discrepancies (AUD-021) | Close every D-item |
| Research communication | 12 | 7.5 | 9.00 | Detail pages with question, background, role, methods, significance; framework figure | No PhD direction (AUD-007); breeding absent (AUD-006); duplication (AUD-012) | A doctoral interests section; one canonical skills view |
| Publication presentation | 10 | 7.0 | 7.00 | Correct citation, author highlight, DOI, APA/BibTeX/RIS tested | One off-topic article; untitled talk; no abstract (AUD-035) | Titled talk with abstract; abstract disclosure |
| PhD application effectiveness | 10 | 6.0 | 6.00 | Simulated reviews average 6.1/10 (07) | PhD intent, identity links, evidence | Sessions 01–02 |
| Information architecture and usability | 8 | 7.0 | 5.60 | All essentials ≤ 2 clicks; 0 broken links or anchors | Home 10 / 18 screens (AUD-011); Education not in the primary nav (AUD-017) | Five-section home; navigation change |
| Mobile responsiveness | 6 | 8.5 | 5.10 | 0 overflow at 320–768 px; menu passes; landscape OK | Very long pages; card over portrait; 20 px touch links (AUD-045) | Shorter pages; ≥ 44 px targets |
| Functional reliability | 5 | 9.0 | 4.50 | 69 PASS / 3 FAIL / 2 PARTIAL; e2e 221/0; no console errors | Text-zoom nav (AUD-025) | Container-query navigation |
| Performance | 4 | 8.0 | 3.20 | Mobile perf 92–98, desktop 100, CLS 0 | Mobile LCP > 2.5 s on 4 of 7 pages (AUD-033) | Font strategy |
| Accessibility | 3 | 9.0 | 2.70 | 0 WCAG A/AA violations (32 scans); keyboard and dialog verified | 2 best-practice rules; no screen reader test | Fix AUD-023/024; screen reader pass |
| Academic SEO | 3 | 6.0 | 1.80 | Titles, descriptions, JSON-LD, 0 broken links | Staging: noindex, localhost OG URL; no ORCID `sameAs`; duplicate Person | Production build; ORCID; `@id` |
| Code quality and maintainability | 3 | 8.0 | 2.40 | Lint, tsc, unit and e2e all green; validated content; 0 `any` | Hard-coded home facts (AUD-046); dead code; uncommitted (AUD-022) | Sessions 00 and 04 |
| **Total** | **100** | | **73.1** | | | |

**Current score: 73 / 100. Good, but requires meaningful improvements.**

**Potential after the roadmap:** about **87 / 100** ("Strong professional academic portfolio").

The ceiling is set by the candidate's research record, not by the website. Moving above about 90 needs more outputs (titled presentations, first-author work, public code), which design cannot supply.

**Audit coverage: about 85%.**

| | |
|---|---|
| **Covered** | Every route at 9 viewports; Chromium, Firefox and WebKit; functional matrix; axe; Lighthouse lab; source reconciliation; Crossref and OpenAlex; code checks; privacy |
| **Not covered** | Real users; screen readers; physical devices; field CWV; production SEO; ResearchGate and LinkedIn content (bot protection); the Peñagaricano, UC Davis, MIT and Copenhagen benchmarks (unavailable) |

**Score status.** Provisional for SEO and performance, because both need a production deployment.
