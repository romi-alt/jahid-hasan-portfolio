# 04 — UX, information architecture and home page audit

These are heuristic evaluations made by the audit team, simulating supervisors. **No real users were tested.**

## 5. First-impression tests (home page, 1440×900 and 390×844)

Above the fold at 1440×900 (`screenshots/desktop/component--hero-above-fold-1440.jpg`):
- name
- an "Open to doctoral opportunities" pill
- subtitle: "Animal Genomics & Comparative Transcriptomics"
- a 3-line intro
- designation and affiliation
- buttons: Explore my research, Download academic CV
- links: Email, ResearchGate, Online CV
- the field portrait with the "Currently" card

At 390×844 the portrait drops below the fold. Name, subtitle, intro and both buttons stay visible.

| Test | Question | Result | Evidence |
|---|---|---|---|
| **5 s** | Who is he? | ✅ The name dominates at 92 px | Hero |
| | Discipline? | ✅ "Animal Genomics & Comparative Transcriptomics" (slightly overstated, AUD-020) | Subtitle |
| | Primary direction? | ✅ Environmental stress → gene expression | Intro |
| | Professional identity? | ✅ "MSc Researcher, Suranaree University of Technology" plus the affiliation masthead | Hero |
| | Trustworthy? | ⚠️ The page is polished, but the casual portrait and SaaS-style decoration pull against it | AUD-015, AUD-016 |
| **15 s** | Academic background? | ⚠️ GPA figures are visible; degree names appear only in small type | Credentials bar |
| | Strongest research experience? | ✅ Section 01, the MSc thesis, starts one screen down | §01 |
| | Interests? | ✅ Framework §02, though it is the second screen down | §02 |
| | Publications? | ⚠️ "2022 Peer-reviewed article" is a figure, not a citation; the full citation is at §04 (≈3.5 screens down) | §04 |
| | Current status? | ✅ "Currently: MSc thesis" card and "Open to doctoral opportunities" | Hero |
| | CV? | ✅ Header button plus hero button | Header |
| | Contact? | ✅ Header "Contact" and the hero "Email" link | Header |
| **60 s** | Alignment with my lab? | ⚠️ Yes for transcriptomics or stress physiology; **no** for animal breeding or quantitative genetics (AUD-006) | |
| | What did he do independently? | ⚠️ "My role" lists are clear but self-reported; there are no outputs (AUD-008) | |
| | Methods? | ✅ Clear and evidence-linked (§05) | |
| | Strongest achievements? | ⚠️ MSc GPA 4.00, one co-authored paper and an untitled talk (AUD-001) | |
| | What does he want to research in a PhD? | ❌ Not answered on the home page; only a dashed "emerging interest" card (AUD-007) | |
| | How to contact? | ✅ Contact panel §08 | |

**Friction points**
- **Credentials bar.** It mixes measures with labels, so the reader spends effort decoding "2022" and "TSB2026".
- **PhD intentions.** These have to be inferred.
- **Length.** The page runs to 10 screens on desktop and 18 on mobile.

## 7. Information architecture

Current navigation:
- Primary: Research · Publications · Experience · About · Contact, plus a "Download CV" button.
- Secondary: Education · Recognition · Photography · Academic CV. These appear in the mobile panel and the footer.

| Ideal route | Present? | Recommendation |
|---|---|---|
| `/` | ✅ | Shorten (AUD-011) |
| `/about` | ✅ | Add a doctoral research interests section |
| `/research`, `/research/[slug]` | ✅ (5 projects) | Keep |
| `/publications` | ✅ | Keep a single page |
| `/publications/[slug]` | ❌ | **Not justified** with 1 article; the project page already serves as the detail page |
| `/education` | ✅ (not in the primary navigation) | **Promote** to the primary navigation (AUD-017) |
| `/experience` | ✅ | Shorten |
| `/skills` | Merged into `/experience/#competencies` | Keep merged; remove the duplicates (AUD-012) |
| `/achievements`, `/certifications` | Merged into `/recognition` | Fold into Education (scholarship) and Experience (courses); 11 items do not justify a page |
| `/conferences` | Merged into `/publications` | Keep merged (1 item) |
| `/gallery` | `/photography` | Move it under About or keep it out of the primary navigation |
| `/cv` | ✅ HTML and PDF | Keep |
| `/contact` | ✅ | Keep |

**Assessment**
- **Navigation depth.** Every page is at most 2 clicks from home, with no dead ends. Every page has a breadcrumb, a footer link set and "related" links.
- **URL consistency.** Lowercase, hyphenated, with trailing slashes.
- **Duplicate content.**
  - The framework figure appears on both `/` and `/research/`.
  - Methods appear in 4 places (AUD-012).
  - The timeline on `/` duplicates the CV.
- **Active indicators.**
  - `aria-current` plus an underline on primary items, including project detail pages, which map to Research.
  - Secondary pages have no header indicator (partial).
- **Sticky header.** It works and keeps its 73 px height when scrolled, adding a shadow. It covers about 8% of a 900 px viewport, which is acceptable.
- **Mobile navigation.**
  - Opens with `aria-expanded`.
  - Escape closes it and returns focus to the toggle.
  - It closes after navigating.
  - The toggle is ≥ 44 px.

Can a professor find the essentials in one or two interactions?

| Item | Clicks from home |
|---|---|
| CV | 1 |
| Publications | 1 |
| Thesis | 1 |
| Contact | 1 |
| Education | 2 on desktop (footer or link), so promote it |
| PhD direction | 2 (About, then #direction), so promote it |

## 8. Section-by-section home page review

| § | Section | Strengths | Weaknesses and missing content | Fix | Priority | Score |
|---|---|---|---|---|---|---|
| 8.1 | Header and navigation | Clear name and monogram, a visible CV button, affiliation masthead, accessible | Education missing; masthead outside landmarks (AUD-023); the text-zoom overflow (AUD-025) | Add Education; move the masthead into the header | P2 | 8 |
| 8.2 | Hero | Strong name and typography, a factual intro, a clear button hierarchy | Casual portrait (AUD-016); glass card covers the portrait; ping pill; subtitle overstates "genomics" (AUD-020); no ORCID | Professional portrait, plain caption, accurate subtitle, ORCID link | P2 | 6.5 |
| 8.3 | Academic statistics | The GPAs are real and verified | "2022" and "TSB2026" are not statistics (AUD-010); no inflated numbers found | Replace with a key-facts list | P2 | 4 |
| 8.4 | About (biography) | Specific, honest about missing neuro and cell-culture experience | Not on the home page; it lives on `/about/` | Keep on `/about/`; a one-line summary on home is enough | P3 | 8 |
| 8.5 | Research interests and framework | A clear distinction between current, documented and emerging; links to evidence | Breeding and quantitative genetics are absent (AUD-006); appears twice | Add the breeding training tier if confirmed; show it once | P1 | 7 |
| 8.6 | Featured publication | Correct citation, the author highlighted, DOI, APA/BibTeX/RIS, "About this study" | Only 1 item, and it is economics; no abstract (AUD-035) | Frame it as early research experience; add an abstract link | P3 | 7.5 |
| 8.7 | Research projects | Detail pages cover question, background, role, methods, significance and an honest findings note | Placeholder tiles (AUD-014); weak projects (whey, COVID) get equal weight; perch status (AUD-002) | Lead with thesis and perch; group the rest under "Earlier work" | P2 | 7 |
| 8.8 | Education (`/education/`) | Degrees, GPA, full coursework, honest status | Not in the primary navigation; trimester labels (AUD-038); IELTS validity (AUD-019) | — | P2 | 8 |
| 8.9 | Experience | Accurate roles, dates and responsibilities; evidence links | Long; mentor period (AUD-018); tutor dates (AUD-037) | — | P2 | 7.5 |
| 8.10 | Skills | No percentage bars; every skill is linked to evidence; "not rated" stated | Duplicated ×4; "Microsoft Office" listed as a research skill | Keep one canonical table; drop MS Office | P2 | 8 |
| 8.11 | Awards and certifications | Correct "non-credit" framing of Coursera; verification links work (HTTP 200) | Minor items over-weighted; certificate gallery (AUD-013) | — | P2 | 6 |
| 8.12 | Conferences and presentations | Oral presentation correctly typed; attendance is not passed off as presenting | Untitled (AUD-001) | — | P1 | 5 |
| 8.13 | Gallery | The candidate's own images; good lightbox; alt text present | Consent pending (AUD-009); prominent on home (AUD-027) | — | P1 (consent) | 7.5 |
| 8.14 | Future research direction | Honest "not yet practised" label | No questions, lab types or intake (AUD-007) | — | P1 | 4 |
| 8.15 | Contact | Email, copy button, CV, ResearchGate, an availability statement | No ORCID or Scholar; Gmail only (AUD-004, AUD-042); no form (not needed) | — | P1 (ORCID) | 7 |
| 8.16 | Footer | Navigation, contact and copyright; no developer branding; "No tracking or analytics" | Decorative wordmark; no "last updated" date (AUD-040) | — | P3 | 7 |
