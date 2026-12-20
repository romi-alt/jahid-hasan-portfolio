# Project status

**As of 19 December 2026 (Session 01 complete):** the build is complete and tested locally. **Deployed to https://jahidhassan.site on Hostinger (Cloud plan) on 20 December 2026, still `noindex`.** Hosting: Git build of `main` (Next.js static export, output `out`, build preset "other"), auto-redeploy on every push to `main`, env `NEXT_PUBLIC_SITE_URL=https://jahidhassan.site`, HTTPS active with redirect. No emails sent.

## Done

- [x] Audit of the original site and sources (46 issues, score 73/100); see `audit/` and `session-01/ISSUE-REGISTER-UPDATED.csv`
- [x] **Session 01 redesign:** forest-green and lime identity (Manrope only), floating capsule header, dark footer, original path-traced DNA hero and orbit renders (`scripts/render-hero/`), six-section home page (-24% desktop / -29% mobile height), restyled inner pages
- [x] **Academic corrections at source:** unverified funders removed; perch project neutral; identity "Animal Science & Transcriptomics"; tutor entry hidden; mentor period "2023 cohort"; recognition tiers; CV filtered; breeding shown as exposure and prospective interest only (`session-01/ACADEMIC-CORRECTIONS-LOG.md`)
- [x] One content source drives pages, HTML CV, PDF CV, JSON-LD and BibTeX/RIS
- [x] Review passes 1-3 with screenshots (`session-01/screenshots/`) and fixes for overflow, contrast, keyboard, text zoom and CV/404 headers
- [x] Tests on the final build: lint 0 errors; tsc pass; unit 10/10; Playwright e2e on Chromium and mobile Chromium 112 passed, 8 skipped, 0 failed; live functional matrix 59/70 pass, 0 fail; axe 0 violations; 0 overflow at 320-1440 px (`session-01/QA-RESULTS.md`)
- [x] Lighthouse lab (local): home mobile perf 100 median, LCP 0.82 s, CLS 0; accessibility and best practices 100 on all 13 runs
- [x] Before/after comparisons and contact sheet (`session-01/comparisons/`)
- [x] Security headers, noindex staging, privacy scan (generic rules; `private-source/` is git-ignored and not in this checkout)

## Not verified
- Firefox, WebKit and mobile WebKit e2e (browser download blocked this session; the pre-session baseline was 221 passed / 79 skipped over 5 projects)
- External link reachability, screen readers, physical devices, field Core Web Vitals

## Blocked on Jahid (see `private-source/audit/05-information-needed.md`)

1. Confirm photo ownership, and consent from the people shown
2. The TSB2026 presentation title and authors
3. The thesis start date; the climbing perch project's title, dates and institution
4. Supervisor name (optional); which LinkedIn URL is his; ORCID ownership
5. The domain to deploy to
6. Sign-off on `private-source/audit/06-approval-checklist.md`

## To open the site to search engines (needs explicit approval, after Jahid answers `session-01/JAHID-CONFIRMATION-QUESTIONNAIRE.md`)

Set `NEXT_PUBLIC_ALLOW_INDEXING=true` in the site's Node.js environment variables and redeploy. Notes: `next.config.ts` runs Turbopack loaders in worker threads because Hostinger's build sandbox blocks loopback TCP.

## Original go-live steps (superseded for hosting)

1. Choose a host and domain (see `docs/deployment.md`).
2. Build with `NEXT_PUBLIC_SITE_URL=https://<domain> NEXT_PUBLIC_ALLOW_INDEXING=true`.
3. Run `npm run cv:pdf`, `npm run check:privacy` and `npm test`.
4. Deploy `out/`, then verify the headers with `curl -I`.

## Known limitations

- The Lighthouse figures are lab data, not field data.
- Not tested with real screen readers or on physical devices.
- ResearchGate and LinkedIn could not be checked automatically (bot protection was respected, not bypassed).
- Crossref metadata could not be fetched (rate limited). The publication was verified through OpenAlex and the DOI.
