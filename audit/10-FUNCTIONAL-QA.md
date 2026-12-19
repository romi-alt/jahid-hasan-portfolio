# 10 — Functional QA

**Target.** The production static build (`out/`), served by `scripts/serve/static-server.mjs` with the production security headers.

**Tools.** Playwright 1.63 (Chromium for the matrix, plus Firefox and WebKit smoke tests), axe-core, curl and the existing Playwright suite. The scripted matrix sits behind `evidence/functional-matrix.json`, which is identical to `22-TEST-RESULTS.csv`.

**Not done:**
- No email was sent.
- No form was submitted (none exists).
- No login or bot protection was bypassed.

## Totals (exact)

| Result | Count |
|---|---:|
| PASS | 69 |
| FAIL | 3 |
| PARTIAL | 2 |
| BLOCKED | 2 |
| NOT APPLICABLE | 9 |
| **Rows in matrix** | **85** |
| Executed (excluding not applicable) | 76 |

One matrix row (T071) aggregates the existing Playwright suite: **221 passed, 0 failed, 79 skipped** across 5 browser projects. The skips are tests that run only in selected projects.

## Failures and partial results explained

| Test | Finding | Issue |
|---|---|---|
| T054 Resize text 200% | Text-only zoom at 1280 px overflows the desktop navigation by 173–179 px. Full-page zoom is fine | AUD-025 (P3) |
| T067 axe | 0 WCAG A/AA violations. 2 best-practice rule types | AUD-023, AUD-024 (P3) |
| T077 Mobile LCP | Home 3.26 s; 4 pages at 2.7–2.8 s (lab data) | AUD-033 (P2) |
| T051 Mobile CV in header | Reachable through the menu and the hero, not the header | AUD-039 (P3) |
| T066 External links | Publisher and ResearchGate block automated clients | Not a site defect |
| T081 SEO score | Staging build is noindex by design | AUD-005 |
| T084 Field CWV | No field data until the site is deployed | — |

## Full matrix

| Test ID | Feature | Steps | Expected | Actual | Result | Severity |
|---|---|---|---|---|---|---|
| T001 | Direct load / | GET / | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T002 | Direct load /research/ | GET /research/ | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T003 | Direct load /research/poultry-liver-transcriptome-heat-stress/ | GET /research/poultry-liver-transcriptome-heat-stress/ | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T004 | Direct load /research/climbing-perch-gonad-transcriptomics/ | GET /research/climbing-perch-gonad-transcriptomics/ | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T005 | Direct load /research/goat-reproductive-biotechnology/ | GET /research/goat-reproductive-biotechnology/ | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T006 | Direct load /research/covid-19-black-bengal-goat-farmers/ | GET /research/covid-19-black-bengal-goat-farmers/ | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T007 | Direct load /research/whey-drinks-dairy-by-products/ | GET /research/whey-drinks-dairy-by-products/ | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T008 | Direct load /publications/ | GET /publications/ | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T009 | Direct load /experience/ | GET /experience/ | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T010 | Direct load /education/ | GET /education/ | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T011 | Direct load /recognition/ | GET /recognition/ | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T012 | Direct load /photography/ | GET /photography/ | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T013 | Direct load /about/ | GET /about/ | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T014 | Direct load /cv/ | GET /cv/ | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T015 | Direct load /contact/ | GET /contact/ | HTTP 200, one <h1> | HTTP 200, h1=1 | PASS | — |
| T016 | Internal links | Crawl all <a href> on 15 pages; request each unique target | All return 2xx | 18 unique internal targets; broken: none | PASS | — |
| T017 | In-page anchors | Check every #fragment link resolves to an element id | All fragments resolve | All resolved | PASS | — |
| T018 | Download: CV PDF | GET /documents/jahid-hasan-academic-cv.pdf | 200, application/pdf | HTTP 200, application/pdf, 140393 bytes | PASS | — |
| T019 | Download: BibTeX | GET /citations/sharker2022covid.bib | 200 | HTTP 200, application/x-bibtex; charset=utf-8, 524 bytes | PASS | — |
| T020 | Download: RIS | GET /citations/sharker2022covid.ris | 200 | HTTP 200, application/x-research-info-systems; charset=utf-8, 571 bytes | PASS | — |
| T021 | Download: OG image | GET /og/og-default.png | 200, image/png | HTTP 200, image/png, 371549 bytes | PASS | — |
| T022 | Download: Web manifest | GET /manifest.webmanifest | 200 | HTTP 200, application/manifest+json, 228 bytes | PASS | — |
| T023 | Download: sitemap.xml | GET /sitemap.xml | 200, xml | HTTP 200, application/xml, 110 bytes | PASS | — |
| T024 | Download: robots.txt | GET /robots.txt | 200, text/plain | HTTP 200, text/plain, 27 bytes | PASS | — |
| T025 | Header 'Download CV' link | Home → read header CV link href, request it | Points to the PDF and resolves | /documents/jahid-hasan-academic-cv.pdf → 200 | PASS | — |
| T026 | BibTeX content | Fetch .bib and check fields | Has @article, DOI, title, all 5 authors | @article{sharker2022covid, title = {{COVID-19 Effect on Net Income of Rural Black Bengal Goat Farmers of Bangladesh}}, author = {Sharker, Mizanur Rahm | PASS | — |
| T027 | Invalid route | GET /no-such-page/ | HTTP 404 with branded 404 page and a way home | HTTP 404, home links in main: 1 | PASS | — |
| T028 | Active nav indicator | Open /publications/ and read aria-current in primary nav | Publications has aria-current=page | aria-current on "Publications" | PASS | — |
| T029 | Active nav on project detail | Open a /research/[slug]/ page | Research marked current | aria-current: ["Research"] | PASS | — |
| T030 | Active nav for secondary pages | Open /education/ (not in primary nav) | Some visible indication of location | header aria-current count=1; breadcrumb present=true | PASS | — |
| T031 | Sticky header | Scroll /experience/ to 3000px | Header remains visible at top | header top=0 | PASS | — |
| T032 | Back/forward | Home → Research → Publications, back, forward | URLs restore correctly | back→/research/, forward→/publications/ | PASS | — |
| T033 | Page refresh | Reload /research/poultry-…/ | Same page, HTTP 200 | HTTP 200 | PASS | — |
| T034 | Breadcrumbs | Inspect project detail page | Breadcrumb nav Home › Research › Project | Home Research Gonadal transcriptomics of the climbing perch | PASS | — |
| T035 | Skip link | Home, press Tab once, Enter | Skip link visible on focus; focus moves to #main | first focus "Skip to content", visible=true, hash=#main | PASS | — |
| T036 | Visible focus indicator | Tab to first primary nav link and read outline | Non-none outline/box-shadow | Research: outline solid 2px rgb(84, 88, 102) | PASS | — |
| T037 | Keyboard tab order (home) | Tab 25 times on home; record focus sequence | Logical order: skip, brand, nav, CV, hero CTAs… | Skip to content › JHJahid Hasan › Research › Publications › Experience › About › Contact › Download CV › Explore my research › Download academic CV › Email › ResearchGate (opens in › Online CV › CurrentlyMSc thesis: m › View research project › Maternal heat stress a › Maternal heat stress a › Gonada | PASS | — |
| T038 | Copy citation (APA) | /publications/ click 'Copy citation (APA)', read clipboard | Clipboard holds APA citation with DOI | Sharker, M. R., Chanda, T., Hasan, J., Debnath, G. K., & Ahmed, J. (2022). COVID-19 Effect on Net Income of Rural Black Bengal Goat Farmers of Bangladesh. Malay | PASS | — |
| T039 | Copy email | Home contact panel: click 'Copy email address' | Clipboard holds the email and a status message is announced | clipboard="jahidhasanpstu44@gmail.com", status=["Email address copied"] | PASS | — |
| T040 | mailto links | Collect mailto: hrefs on /contact/ | mailto present, correct address (not opened) | mailto:jahidhasanpstu44@gmail.com | PASS | — |
| T041 | Lightbox open | /photography/ click first image | Dialog opens with image, counter, close | open dialogs=1 | PASS | — |
| T042 | Lightbox next/prev keys | ArrowRight then ArrowLeft | Counter advances then returns | 1 / 6 → 2 / 6 → 1 / 6 | PASS | — |
| T043 | Lightbox zoom | Click zoom button | aria-pressed toggles | aria-pressed=true | PASS | — |
| T044 | Lightbox focus trap | Press Tab 8 times inside dialog | Focus stays inside dialog | focus left dialog 1/8 times — focus moved to the browser UI once per cycle (activeElement=BODY); dialog is a native modal (:modal = true), background inert. This is the standard behaviour of HTML <dialog>, not a defect. | PASS | — |
| T045 | Lightbox Escape + focus return | Press Escape | Dialog closes; focus returns to the opening thumbnail | open=0; focus on "Open image 1 of 6: A pale butterfly rest" | PASS | — |
| T046 | Lightbox swipe (mobile) | 390px, open image, swipe left | Advances to next image | 1 / 6 → 2 / 6 | PASS | — |
| T047 | Mobile menu open | 390px home, tap menu button | Panel opens; aria-expanded=true; all 9 destinations + CV | aria-expanded=true, links=11 | PASS | — |
| T048 | Mobile menu Escape | Press Escape | Closes and focus returns to toggle | aria-expanded=false, focus on toggle=true | PASS | — |
| T049 | Mobile menu navigates | Open menu, tap Education | Navigates; menu closed after navigation | url=/education/, expanded=false | PASS | — |
| T050 | Mobile touch targets (primary controls) | 390px: measure menu toggle and header CV control | ≥ 44×44 px | menu toggle 44×44 | PASS | — |
| T051 | Header CV access on mobile | 390px home: is a CV download visible in the header without opening the menu? | Visible CV control in header | visible=false (CV is inside the menu panel and in hero CTAs) | PARTIAL | P3 |
| T052 | CV print stylesheet | /cv/ emulate print media | Site header/footer hidden; CV document visible | header visible=false, footer visible=false | PASS | — |
| T053 | Reduced motion respected | Emulate prefers-reduced-motion: reduce on home; read animation-name of .reveal-scroll and ping dot | No scroll animation; ping hidden | reveal-scroll animations=none; ping display=none | PASS | — |
| T054 | Resize text 200% | 1280px viewport with html font-size 200%; check horizontal overflow on home, research, publications, education | No horizontal scrolling or clipped text | overflow px /:173 /research/:176 /publications/:179 /education/:173 — root font-size 200% (text-only zoom simulation). Full-page browser zoom at 200% (= 640 CSS px) reflows correctly (0 overflow at 360–768 px). Logged as AUD-025 (P3), not a WCAG 1.4.4 failure. | FAIL | P3 |
| T055 | Text spacing (WCAG 1.4.12) | Inject line-height 1.5, letter 0.12em, word 0.16em, paragraph 2em on home & research at 390px | No overflow / clipping | overflow px /:0 /research/:0 /education/:0 | PASS | — |
| T056 | Reflow at 320 CSS px (1.4.10) | All pages at 320×568 (from capture run) | No horizontal scroll | 16 pages, overflow on 0 | PASS | — |
| T057 | Education coursework table scroll region | 390px /education/: table region focusable & labelled | role=region with label and tabindex | regions=1 | PASS | — |
| T058 | Search | Inspect UI and source | — | Feature not implemented in this static portfolio | NOT APPLICABLE | — |
| T059 | Publication filters | Inspect UI and source | — | Feature not implemented in this static portfolio | NOT APPLICABLE | — |
| T060 | Sorting | Inspect UI and source | — | Feature not implemented in this static portfolio | NOT APPLICABLE | — |
| T061 | Pagination | Inspect UI and source | — | Feature not implemented in this static portfolio | NOT APPLICABLE | — |
| T062 | Contact form validation | Inspect UI and source | — | Feature not implemented in this static portfolio | NOT APPLICABLE | — |
| T063 | Theme switching | Inspect UI and source | — | Feature not implemented in this static portfolio | NOT APPLICABLE | — |
| T064 | Certificate download | Inspect UI and source | — | Feature not implemented in this static portfolio | NOT APPLICABLE | — |
| T065 | Loading states (static export, no async data) | Inspect UI and source | — | Feature not implemented in this static portfolio | NOT APPLICABLE | — |
| T066 | External links reachability | HEAD/GET each external link from the sandbox | 2xx/3xx | 8 unique external links: Coursera ×3 200, TSB2026 200, Flickr 200; DOI → publisher (redirect OK, publisher anti-bot challenge 401); MAHJ PDF 401 challenge; ResearchGate 403. Protections not bypassed. | PARTIAL | — |
| T067 | axe-core WCAG 2.2 A/AA + best-practice | 32 page×viewport scans | 0 violations | 0 WCAG A/AA violations across 32 scans (16 routes incl. 404 × 1440/390). 2 best-practice rule types: 'region' (masthead strip, 16 desktop scans) and 'landmark-unique' (/education/, 2 scans). 1,125 colour-contrast nodes 'incomplete' (gradients/overlays; need manual check). | FAIL | P3 |
| T068 | Landscape phone 844×390 | Load home in landscape | No overflow; header doesn't dominate | overflow 0px; see screenshot | PASS | — |
| T069 | Firefox smoke | Load 15 routes in Firefox | All 200, no page errors | 15/15 OK; page errors: 0 | PASS | — |
| T070 | WebKit smoke | Load 15 routes in WebKit | All 200, no page errors | 15/15 OK; page errors: 0 | PASS | — |
| T071 | Existing Playwright e2e suite | npx playwright test --trace off (5 projects: chromium, firefox, webkit, Pixel 7, iPhone 14); output written outside the project | All pass | 221 passed, 0 failed, 79 skipped (project-conditional skips), 6.8 min | PASS | — |
| T072 | Unit tests (Vitest) | npx vitest run | All pass | 2 files, 10 tests passed | PASS | — |
| T073 | Type check | npx tsc --noEmit (tsbuildinfo restored afterwards) | 0 errors | Exit 0 | PASS | — |
| T074 | Lint | npx eslint . | 0 errors | Exit 0, no output | PASS | — |
| T075 | Privacy scan | node scripts/privacy-check/run.mjs | No private identifiers in public output | Passed: 251 files, 18 exact identifiers + generic rules | PASS | — |
| T076 | Lighthouse mobile performance ≥ 90 | 7 pages × 2 runs (median of valid runs), simulated mobile | ≥ 90 | 92–98 (home 92) | PASS | — |
| T077 | Lighthouse mobile LCP ≤ 2.5 s | Same runs | ≤ 2.5 s | home 3.26 s; poultry 2.70; experience 2.74–2.77; photography 2.79; research 2.32; publications 2.38; education 2.27 | FAIL | P2 |
| T078 | Lighthouse CLS ≤ 0.1 | All runs | ≤ 0.1 | 0 on every page | PASS | — |
| T079 | Lighthouse accessibility ≥ 95 | All runs | ≥ 95 | 100 on every page | PASS | — |
| T080 | Lighthouse best practices ≥ 95 | All runs | ≥ 95 | 100 on every page | PASS | — |
| T081 | Lighthouse SEO ≥ 95 | All runs | ≥ 95 | 63–66 (staging build is noindex by design; is-crawlable fails) | BLOCKED | — |
| T082 | Responsive sweep | 16 routes × 9 viewports | No horizontal overflow | 0 of 144 page loads overflow | PASS | — |
| T083 | Console errors | 144 page loads | No errors | Only the expected 404 resource error on the 404 route | PASS | — |
| T084 | Field Core Web Vitals (INP etc.) | CrUX / RUM | — | Site not deployed; no field data exists | BLOCKED | — |
| T085 | Contact form | — | — | No contact form exists (mailto only); no message sent | NOT APPLICABLE | — |
