# 17 — Proposed redesign strategy (not implemented)

**Principle.** Credibility comes from content density, real evidence and restraint, not from decoration. This is an **evolution**, not a rebuild. The foundations (data model, accessibility, performance, palette, typography) are sound.

## Visual identity

"Editorial research notebook":
- off-white paper background, navy serif headings, Inter body
- thin rules instead of cards
- one indigo accent
- real lab imagery and, when approved, real scientific figures

## Tokens

| System | Recommendation |
|---|---|
| Colour | **Keep** the current tokens: navy #23284a, accent #4b5394, ink #1f2230, muted #545866, paper #f6f5f3, line #e2e1dd, crimson #8e2a35 (status only). Remove the gradients (flat navy buttons), the glows, the grid and the grain. Allow at most one dark band per page (the footer) |
| Typography | **Keep** Newsreader (headings) with Inter (body). Scale: H1 56/64 px desktop, 40 px mobile (from 92 px; calmer); H2 36 px; H3 24 px; body 17–18 px at 1.65; labels ≥ 12 px with 0.08em tracking. Prose max-width 65ch |
| Spacing | 4 px base. Section padding 64 px desktop and 48 px mobile (from 64–96). Component gaps 16, 24 and 32 |
| Containers | 1200 px content container; 720 px reading column for prose; full-bleed only for the footer |
| Grid | 12 columns on desktop (4 + 8 label/content pattern, kept); 1 column on mobile |
| Radius and shadows | Radius 4–8 px; at most one shadow level, used for the publication card and the lightbox only |

## Navigation

```
[JH] Jahid Hasan      Research  Publications  Experience  Education  About  Contact   [CV ↓]
```

- Recognition folds into Education (scholarship) and Experience (courses).
- Photography moves under About ("Beyond the lab").
- On mobile, keep the menu button and add a compact "CV" link beside it.

## Home page section order (target ≤ 6 desktop screens)

```
┌───────────────────────────────────────────────────────────────┐
│ Jahid Hasan                                   [professional   │
│ Animal transcriptomics & molecular genetics    portrait]      │
│ MSc researcher, Suranaree University of Technology            │
│ 2-line research statement (question-led)                      │
│ Seeking a PhD from ‹year› in ‹fields›                         │
│ [Research]  [CV PDF]   ORCID · ResearchGate · Email           │
├───────────────────────────────────────────────────────────────┤
│ CURRENT RESEARCH: thesis (image | question | my role | link)  │
├───────────────────────────────────────────────────────────────┤
│ PROJECTS: thesis · perch · goat RA (equal rows, real images)  │
│ Earlier work: COVID paper · whey (one line each)              │
├───────────────────────────────────────────────────────────────┤
│ PUBLICATIONS & PRESENTATIONS: TSB2026 (titled) + MAHJ 2022    │
├───────────────────────────────────────────────────────────────┤
│ DOCTORAL INTERESTS: 2–3 questions · methods to learn ·        │
│ lab types · framework figure (single instance)                │
├───────────────────────────────────────────────────────────────┤
│ Contact line + footer (updated ‹month year›)                  │
└───────────────────────────────────────────────────────────────┘
```

On mobile (390 px) the order is the same with the portrait after the statement. Remove:
- the credentials strip (put the GPAs in the statement or the Education teaser)
- the methods section
- the journey timeline (it lives in the CV)
- the photography band

## Page templates

- **Research project layout.** Keep the current structure:
  - meta sidebar (status, period, institution, PI, funding only when verified)
  - question, background, contribution, methods, significance, findings
  - photographs
  - related links

  Add "Outputs" (abstract, poster, code) when available, and italicise binomials.
- **Publications.** One list, grouped as "Journal articles" and "Conference presentations". Each item has:
  - a full citation with Jahid's name in bold
  - a type label
  - DOI, abstract disclosure, APA, BibTeX and RIS

  Add filters only at 8 or more items.
- **Academic CV.** Keep the HTML and PDF from one source. Reorder for PhD committees:
  1. Education
  2. Research experience
  3. Publications and presentations
  4. Skills (one table)
  5. Teaching
  6. Scholarships
  7. Training
  8. Service

  Drop minor items (Olympiad round 1, the 2016 certificate) from the PDF.

## Mobile, animation, photography and components

- **Mobile:**
  - one column
  - portrait below the statement
  - all action links ≥ 44 px on coarse pointers
  - no overlays on photographs
- **Animation:**
  - none, except 150–200 ms colour and underline transitions on hover and focus
  - remove the pulse and the scroll-lift
  - always respect `prefers-reduced-motion`
- **Photography:**
  - real, owned and consented images only
  - one professional portrait
  - lab images cropped to 4:3 or 3:2 with captions that say what is happening
  - no stock or decorative "science" art
- **Components:**
  - ruled lists rather than card grids
  - text status labels (no pills for tags)
  - icons only beside actions
  - one button style per role (primary navy, secondary outline)

## Decisions

| Question | Answer |
|---|---|
| 1. What remains unchanged | Data model and validation, palette, type pairing, project detail structure, evidence-linked competencies, honesty labels, the accessibility and performance baseline, CV generation, security headers, privacy scan |
| 2. What to improve visually | Hero (portrait and subtitle), label sizes, prose measure, button style, project images |
| 3. What to restructure | Home (8 → 5 sections), navigation (add Education; merge Recognition and Photography), skills (one canonical place), the experience page order |
| 4. What to rebuild | Nothing wholesale. Rebuild the home credentials and journey data path (AUD-046) |
| 5. What to remove | Glass card, glows, grid, grain, footer wordmark, ping pill, motif tiles, stat strip, MS Office, unverified funders |
| 6. What to add | ORCID, a doctoral interests section, the titled TSB2026 entry with abstract, one checkable artefact (code or abstract), last-updated date, news (optional), a breeding-training tier (if confirmed) |
| 7. What needs factual confirmation | TSB2026 title and authors; perch status, dates, institution and PI; thesis start; funders (UNICEF, the SURC grant name); mentor period; BAU dates and permission; ORCID; LinkedIn; supervisor name; photo ownership and consent; P03 contribution; intake year and PhD questions; the IELTS plan |
