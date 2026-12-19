# Audit package: Jahid Hasan academic portfolio (19 December 2026)

Start with `MASTER-AUDIT-REPORT.md`, which is self-contained, or `00-EXECUTIVE-SUMMARY.md`.

| Path | Content |
|---|---|
| `00`–`19` `*.md` | Detailed reports |
| `20-MASTER-ISSUE-REGISTER.csv` | 46 unique issues (AUD-001…AUD-046) with severity, file, evidence, fix, effort and acceptance criteria |
| `21-CONTENT-RECONCILIATION.csv` | 48 content items: source, website, status, accuracy, action |
| `22-TEST-RESULTS.csv` | 85 functional, quality, accessibility and performance test rows |
| `evidence/page-metrics.json` | Per-route × viewport metrics (overflow, targets, fonts, headings, console) |
| `evidence/console-and-network.json` | Console errors and failed requests |
| `evidence/axe-results.json` | 32 axe scans |
| `evidence/functional-matrix.json` | Same data as the test CSV |
| `evidence/resource-weights.json` | Transfer sizes per page |
| `evidence/lighthouse/` | Summary (medians) and one raw home-mobile report |
| `evidence/external-links.json` | External links found on the site |
| `evidence/crossref-raw.json` | Crossref record for the DOI |
| `evidence/benchmarks.json` | Benchmark site data |
| `screenshots/desktop`, `screenshots/tablet`, `screenshots/mobile` | `‹page›--‹WxH›.jpg` full-page captures (reduced motion); `component--*` captures of individual components |
| `screenshots/issues` | Issue evidence and interaction states (focus ring, skip link, lightbox, sticky header, 404, text zoom, text spacing, hero card) |
| `screenshots/benchmarks` | First screen of 10 benchmark sites (third-party pages, captured for review only) |

**Exclusions.** The package holds no private documents, source CVs, transcripts, certificates' originals, credentials, `node_modules` or build directories. It was scanned with the project's privacy scanner before zipping.

**Audit scripts.** Playwright capture, functional and benchmark scripts were run from a scratch directory outside the project. Their logic is described in the reports.
