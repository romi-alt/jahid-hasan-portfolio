# Session 01 — hand-off prompt for a new Claude Code session

Paste everything below the line into a new Claude Code session that has the repository
`romi-alt/jahid-hasan-portfolio` attached.

---

You are continuing **Session 01** of Jahid Hasan's academic portfolio, a Next.js 16 static-export site
(React 19, TypeScript strict, Tailwind v4, zod-validated content in `src/content/*.ts`). All work so far is on
`main`. **Work only on `main`**: commit to `main` and push to `origin main` (`git push origin main`). Do not create
branches or pull requests. Pull first (`git pull origin main`) and push after each completed step below, so nothing
lives only in your container.

## Setup
1. `npm ci`. The Chromium that ships with Playwright is pre-installed (do not run `playwright install`). Firefox and
   WebKit may need `npx playwright install firefox webkit` if the e2e suite needs them; if that is blocked, say so.
2. `npm run build`. Prebuild runs the content check, citations and headers. The output is `out/`.
3. Serve the new build: `node scripts/serve/static-server.mjs out 4500`. Serve the pre-Session-01 build for "before"
   images: `node scripts/serve/static-server.mjs session-01/before-site 4501`.
4. Read `scripts/qa/README.md` (QA scripts), `audit/` (the 46-issue audit, `audit/20-MASTER-ISSUE-REGISTER.csv`,
   score 73/100), and the git log message of the Session 01 commit.
5. `private-source/` is NOT in git (it holds private originals and the privacy denylist). Its absence is expected:
   `npm run check:privacy` will then apply only the generic rules. Say so in the report; never recreate the folder.

## What is already done (do not redo)
- **Visual identity:**
  - forest green and lime palette (tokens in `src/app/globals.css`), Manrope font
  - floating capsule header with container-query collapse, dark footer
  - lime helix icon (`src/app/icon.svg`); manifest colours updated
- **Hero:** full-bleed original DNA path-trace renders (`public/images/hero/`). The pipeline is in
  `scripts/render-hero/`, and the 100-spp masters are in `session-01/asset-masters/`. The renders are labelled as
  illustrations, not research data.
- **Homepage** (`src/app/page.tsx`), six sections:
  - hero
  - meet the researcher (circular portrait)
  - research orbit (`ResearchOrbit.tsx`, four tabs)
  - featured publication
  - academic journey (derived from `src/content/highlights.ts`)
  - future research and contact
- **Content corrections at source:**
  - unverified funders removed (P01, P04)
  - climbing perch shown neutrally as "Research project"
  - identity changed to "Animal Science & Transcriptomics"; new hero statement
  - recognition `tier` and `inCv`
  - tutor entry hidden (`public: false`); mentor period set to "2023 cohort"
  - Microsoft Office removed from skills; coursework term note added
  - `*italic*` formatter (`src/lib/rich.tsx`); Person `@id`
- **Inner pages:**
  - restyled
  - Experience grouped via `experienceGroups`, with de-duplicated "Used in" evidence and galleries in `<details>`
  - Recognition leads with the academic tier; certificates are in a disclosure
  - About has the breeding-exposure block
  - the thesis page has the RNA-seq workflow figure
  - CV filters `public` and `inCv`
- **Generated files:** CV PDF and OG card regenerated.
- **Screenshots:** pass-1 screenshots are in `session-01/screenshots/pass-1/` (with `heights.json`). Homepage height
  before the redesign: 9,100 px on desktop and 15,369 px on mobile.

## Remaining tasks (in order)
1. **Review pass 1:**
   - Look at every image in `session-01/screenshots/pass-1/` (desktop 1440, tablet 820, mobile 390).
   - Fix layout or visual defects: spacing, overflow, contrast, leftover old styling, and any `font-serif`,
     `accent` or `navy` classes (`grep -rn "accent\|navy\|crimson\|font-serif" src`).
   - Then do **pass 2** (refinement) and **pass 3** (responsive and interaction: mobile menu, orbit tabs with
     keyboard, galleries, 200% text zoom at 1280 px, reduced motion).
   - Re-shoot after each pass with `node scripts/qa/shots.mjs http://localhost:4500 session-01/screenshots/pass-N`.
2. **Tests** (run them for real and report actual numbers; never claim a result you did not run):
   - `npm run lint`, `npx tsc --noEmit`, `npm run test:unit` (baseline 10 passed).
   - Full e2e: `npx playwright test --trace off` (baseline 221 passed, 79 skipped, across 5 projects including
     Firefox and WebKit). The tests constrain UI names:
     - nav "Primary"; button "Open menu"; nav "Mobile"
     - footer nav "Footer" containing Education, Recognition, Photography, Academic CV
     - link "DOI"; exactly one `strong` "Jahid Hasan" on Publications
     - "Copy citation (APA)" changes to "Citation copied"
     - publications H1 exactly "Publications and presentations"
     - contact: "Write an email" and "Copy address"

     Fix the code, or update a test only when the requirement itself changed. Record every test change.
   - Functional matrix: adapt `scripts/qa/func.mjs` (port and output folder) and compare with the audit baseline
     (69 / 3 / 2 / 2 / 9).
   - Check all 15 routes; check that no content was lost compared with the before-site (content preservation).
3. **Lighthouse:**
   - Use a production build, Lighthouse via `npx lighthouse`, with `CHROME_PATH` pointing to the pre-installed
     Chromium.
   - Run the mobile homepage 3 times and report the median and range.
   - Also run desktop home and a few inner pages.
   - Targets: desktop ≥95, mobile ≥90, Accessibility ≥95, Best Practices ≥95, LCP ≤2.5 s, CLS ≤0.1.
   - Never fabricate scores.
4. **Before/after comparisons** (side by side, port 4501 against 4500) for:
   - desktop hero, mobile hero
   - full desktop home, full mobile home
   - research, research detail, publications, education, experience
   - gallery (/photography/), contact, navigation, footer

   Also make one contact sheet. Report homepage heights and the percentage reduction.
5. **Documents in `session-01/`:**
   - executive summary
   - updated 46-issue register CSV (resolved / partial / deferred, with evidence)
   - academic corrections log, content preservation report
   - performance, accessibility and regression results
   - asset source register: the original path tracer, scene parameters, illustrations vs research photos
   - `JAHID-CONFIRMATION-QUESTIONNAIRE.md`, covering:
     - TSB2026 title and authors
     - perch project dates, institution and PI
     - funders
     - ORCID and Scholar
     - PhD intake year and topics; breeding/QG interest
     - photo consent, professional portrait
     - mentor period, tutor dates
     - IELTS retake, SUT email
     - thesis start and supervisor
     - LinkedIn, domain
   - remaining issues, changed-file inventory, updated weighted scorecard
   - Also update `docs/design-system.md` and `PROJECT-STATUS.md`.
6. **Package `JAHID-HASAN-SESSION-01-ACCEPTANCE.zip`** with the documents and screenshots (no node_modules, .next,
   out or private files). `*.zip` is git-ignored, so keep the ZIP local and tell the user where it is.

## Rules (still in force)
- **Do not deploy or publish.** Keep staging builds noindex. Do not send emails, buy services or create accounts.
- **Do not fabricate or exaggerate anything:**
  - findings, publications, skills, collaborations, awards, metrics or test results
  - unknown facts are omitted until Jahid confirms them, and go in the questionnaire
  - present animal breeding and quantitative genetics only as prospective interests
- **Never publish private data:** student ID, birth date, verification numbers, transcripts, phone numbers,
  referees' contact details.
- **Do not create profile links:** no fake or empty ORCID, Scholar, LinkedIn or GitHub links.
- **This repo is public.** Before every push, run `npm run check:privacy` and check that nothing private is staged.
- **Commit messages** describe what changed. Push to `main` after each step.
