# Project status

**As of 19 December 2026:** the build is complete and tested locally. **Not deployed, not published, no accounts created, no emails sent.**

## Done

- [x] Audit of the original Google Site (8 pages, 79 unique images) and of the CV (DOCX), the application PDF and the certificates
- [x] Reconciliation of conflicting facts; 22 discrepancies recorded (`private-source/audit/02-content-reconciliation.md`)
- [x] Publication verified (OpenAlex and DOI); TSB2026 conference verified; ORCID and LinkedIn withheld until confirmed
- [x] All 15 routes, plus sitemap, robots, web manifest and 404, as a static export
- [x] One content source drives the pages, the HTML CV, the 3-page PDF CV, JSON-LD and BibTeX/RIS
- [x] Original design system (no stock imagery, no fake metrics); OG card
- [x] Redesign drawing on established lab sites: professional slate-indigo palette, affiliation masthead, research-framework figure, project tile grid and an "Approaches" section (all re-tested)
- [x] Premium UI pass: card depth, grain-textured dark surfaces, arched hero portrait with a "Currently" card, credentials bar of real figures, scroll-in motion, contact panel and wordmark footer (re-tested: 221 passed, 0 failed)
- [x] Security headers for Vercel, Netlify and Cloudflare, plus an nginx example; staging builds are noindex
- [x] Privacy: private-source is git-ignored; a build-time privacy scan with a private denylist
- [x] Tests: 10/10 unit; 221 passed / 0 failed e2e across Chromium, Firefox, WebKit and 2 mobile emulations; axe WCAG 2.2 A/AA clean
- [x] Lighthouse lab data: mobile performance 91–98, desktop 100, accessibility 100, best practices 100
- [x] Screenshots of every route on desktop and mobile
- [x] Private manifests: `source-manifest.json` (SHA-256 checksums), `image-manifest.json` (86 images), `evidence-registry.json` (31 claims)
- [x] Simulated supervisor reviews (3) and research-profile recommendations

## Blocked on Jahid (see `private-source/audit/05-information-needed.md`)

1. Confirm photo ownership, and consent from the people shown
2. The TSB2026 presentation title and authors
3. The thesis start date; the climbing perch project's title, dates and institution
4. Supervisor name (optional); which LinkedIn URL is his; ORCID ownership
5. The domain to deploy to
6. Sign-off on `private-source/audit/06-approval-checklist.md`

## To go live (needs explicit approval)

1. Choose a host and domain (see `docs/deployment.md`).
2. Build with `NEXT_PUBLIC_SITE_URL=https://<domain> NEXT_PUBLIC_ALLOW_INDEXING=true`.
3. Run `npm run cv:pdf`, `npm run check:privacy` and `npm test`.
4. Deploy `out/`, then verify the headers with `curl -I`.

## Known limitations

- The Lighthouse figures are lab data, not field data.
- Not tested with real screen readers or on physical devices.
- ResearchGate and LinkedIn could not be checked automatically (bot protection was respected, not bypassed).
- Crossref metadata could not be fetched (rate limited). The publication was verified through OpenAlex and the DOI.
