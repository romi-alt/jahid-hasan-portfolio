# Single source for the master issue register. Generates audit/20-MASTER-ISSUE-REGISTER.csv
import csv, json
I = []
def add(sev, route, comp, file, desc, ev, shot, uimp, aimp, fix, effort, acc, cat):
    I.append(dict(id=f"AUD-{len(I)+1:03d}", severity=sev, category=cat, route=route, component=comp, file=file, description=desc, evidence=ev,
                  screenshot=shot, user_impact=uimp, academic_impact=aimp, recommended_fix=fix, effort=effort, acceptance_criteria=acc))

# ---------------- P1 ----------------
add("P1", "/, /publications/, /recognition/, /cv/", "Credentials bar; PublicationsPage; CvDocument", "src/content/publications.ts (presentations[0].title = null); src/app/page.tsx",
    "The TSB2026 oral presentation has no title, authors or abstract, yet it is promoted as one of four headline credentials ('TSB2026 — Oral presentation') and appears in the home timeline, publications, recognition and CV. The conference (23–24 Nov 2026) has already taken place.",
    "publications.ts title:null; screenshots show 'Oral presentation, TSB2026' with no title; conference site HTTP 200 (tsb2026.kku.ac.th).",
    "desktop/home--1440x900.jpg; desktop/publications--1440x900.jpg", "Visitors cannot see what was presented.",
    "An untitled talk reads as unverifiable; a supervisor will ask 'on what?'. It weakens the strongest recent research signal.",
    "Obtain title, author list, presenting author and abstract/proceedings reference from Jahid; render them; link the programme page if public. Until then, remove it from the headline credentials bar.",
    "S (content) once facts supplied", "Presentation entry shows title + authors + date; no headline credential lacks a verifiable reference.", "Content accuracy")
add("P1", "/research/climbing-perch-gonad-transcriptomics/, /research/, /cv/", "Project P02", "src/content/research.ts (P02)",
    "Climbing perch project is labelled 'Ongoing — research project', 'Since 2025'. The candidate's live Google Site gives 'May 2025 – July 2026' (i.e. finished), the DOCX CV gives '06/2025 – present'. Host institution and supervisor are missing; the page claims the 'full workflow' (sampling → RNA-seq → DGE → pathways → histology) with no output to corroborate it.",
    "Live crawl of sites.google.com/…/research-experience (19 Dec 2026): '(May 2025 - July 2026)'; research.ts status 'ongoing', institution null.",
    "desktop/project-perch--1440x900.jpg", "Status may be wrong today.",
    "Dates/status inconsistent across the CV, the old site and the new site are a classic credibility flag in admissions.",
    "Confirm dates, status, institution, PI and whether RNA-seq data were analysed by Jahid; set status to Completed if it ended July 2026; add institution/PI.",
    "S", "Status, dates, institution consistent across site, PDF CV and DOCX CV; reconciliation D02/D03 closed.", "Content accuracy")
add("P1", "/research/, /research/whey-drinks-dairy-by-products/, /research/poultry-liver-transcriptome-heat-stress/, /cv/", "Project metadata 'Funding'; JSON-LD funder; CV line", "src/content/research.ts (P01.funding, P04.funding); src/app/research/page.tsx:102; src/app/research/[slug]/page.tsx:61,68; src/components/cv/CvDocument.tsx:71",
    "Funding attributions are shown as fact although unverified: P04 'Funding: UNICEF' (no document; the project overview itself says only 'reported as funded') and P01 'Suranaree University Research Committee' (exact grant name unconfirmed, info-needed #14). Both are emitted as schema.org 'funder' and as 'Funded by …' in the PDF CV.",
    "research.ts P04 funding:'UNICEF'; private reconciliation D20 'No document'; research listing shows 'Funding UNICEF' unqualified.",
    "desktop/research--1440x900.jpg", "Misleading metadata.",
    "An unverifiable funder claim — especially a UN agency — is the kind of detail a committee may check; if wrong it damages trust in everything else.",
    "Remove funder fields until evidence is supplied, or render 'Reported funder (unverified)'; never emit unverified funders in JSON-LD.",
    "XS", "No unverified funder appears in HTML, JSON-LD or the PDF CV.", "Content accuracy")
add("P1", "All", "Academic identity / contact", "src/content/contact.ts",
    "No persistent researcher identifier. ORCID 0009-0007-6692-650X exists but ownership is unconfirmed; no Google Scholar profile; the only academic profile is ResearchGate (HTTP 403 to automated checks). JSON-LD sameAs = ResearchGate + Flickr.",
    "contact.ts profiles; reconciliation D22; curl ResearchGate 403.", "", "Visitors cannot cross-check the record.",
    "ORCID is expected by most PhD portals and supervisors; its absence makes the identity harder to verify (name 'Jahid Hasan' is common).",
    "Jahid confirms or registers ORCID; optionally creates a Google Scholar profile; add both to contact.ts, header links and sameAs.",
    "XS once IDs exist", "ORCID iD visible on home, contact and CV; included in Person.sameAs.", "Credibility")
add("P1", "All", "Deployment configuration", "src/lib/site.ts; src/app/layout.tsx (metadataBase); out/",
    "The site is not deployed and has no domain. The current build is a staging build: robots 'Disallow: /', meta noindex, empty sitemap, no canonicals, and og:image/twitter:image resolve to http://localhost:3000/og/og-default.png.",
    "out/robots.txt; out/sitemap.xml (empty urlset); <meta property=og:image content=http://localhost:3000/…> in out/index.html.", "", "The portfolio cannot be visited, shared or indexed.",
    "Zero discoverability; link previews would break if this build were deployed.",
    "Choose a domain (decision for Jahid), build with NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_ALLOW_INDEXING=true, verify og:image absolute URL, sitemap and canonicals before go-live.",
    "S", "Production build: robots allows crawl, sitemap lists 15 URLs, og:image is https://<domain>/og/og-default.png.", "SEO / deployment")
add("P1", "/, /research/, /about/", "Positioning (hero subtitle, framework, research interests)", "src/content/profile.ts; src/content/framework.ts",
    "The brief lists animal breeding, animal genetics and quantitative genetics as target interests, but the site never mentions animal breeding or quantitative genetics outside the coursework table. The two breeding-focused graduate courses (Molecular Genetic Technology for Animal Breeding; Gene Action for Animal Breeding Technology) are not used as evidence anywhere.",
    "grep: 'breeding' appears only in coursework, project descriptions of breeder hens and a farm name; profile.researchInterests has no breeding/quantitative-genetics item.",
    "desktop/home--1440x900.jpg", "Animal-breeding visitors do not see themselves in the profile.",
    "An animal breeding or quantitative genetics PI may conclude there is no alignment within 15 seconds.",
    "Jahid decides whether breeding/quantitative genetics is a PhD target. If yes: add 'Animal breeding and genetics (training)' to interests, cite the two courses as evidence, and state the intended bridge (transcriptomics → trait genetics). Do not claim GWAS/BLUP/genomic-selection experience without evidence.",
    "S (after decision)", "Research interests distinguish training vs experience vs interest for breeding/QG; no unsupported method claims.", "Research communication")
add("P1", "/, /about/", "Future PhD direction", "src/content/profile.ts (futureDirection, seekingStatement); src/app/page.tsx",
    "The intended doctoral research is described only in two generic sentences (About #direction) and one dashed framework card. There are no concrete research questions, no description of the type of lab sought, no timeline (intake year) and no home-page section for it.",
    "profile.futureDirection (1 sentence); home sections 01–08 contain no 'PhD direction' section.", "desktop/about--1440x900.jpg", "A supervisor cannot tell what Jahid wants to do next.",
    "Fails the 60-second supervisor test on 'what does he want to research during a PhD'.",
    "Add a short 'Doctoral research interests' section (home + About): 2–3 candidate questions grounded in his thesis, the methods he wants to learn, lab types sought, intake year. Wording must come from Jahid.",
    "M", "A visitor can answer 'what PhD project would he want?' from the home page alone.", "PhD effectiveness")
add("P1", "/, /publications/, /research/", "Research evidence", "src/content/publications.ts; src/content/research.ts",
    "Evidence of genomics competence is entirely self-described: the only publication is livestock economics (survey, 3rd of 5 authors); no thesis abstract, poster, slide deck, code repository or figure demonstrates the RNA-seq work that the profile is built around.",
    "publications.ts has 1 article (economics); research.ts approvedFindings empty for P01/P02; no GitHub/code links.", "", "Claims cannot be checked.",
    "Genomics PIs weigh demonstrable analysis skills; a public pipeline or the TSB2026 abstract would materially strengthen the case.",
    "With supervisor approval, add one of: TSB2026 abstract, thesis proposal summary, a methods figure (no unpublished data), or a public code repository of the RNA-seq workflow on public data.",
    "M (depends on Jahid)", "At least one externally checkable artefact supports the transcriptomics claim.", "Credibility")
add("P1", "/photography/, /experience/, /research/goat-reproductive-biotechnology/", "Images", "scripts/optimize-images/assets.mjs; src/content/photography.ts",
    "Ownership of all photographs and consent of identifiable people (laboratory sessions, goat handling, imaGen bootcamp group photos) are still unconfirmed (info-needed #1–2).",
    "private-source/audit/05-information-needed.md items 1–2 open.", "desktop/experience--1440x900.jpg", "Possible privacy complaint.",
    "Publishing identifiable people without consent is a professional-conduct risk.",
    "Obtain confirmation; remove or crop any image lacking consent before launch.",
    "S", "Every published image with identifiable people has recorded consent; photographer credit confirmed.", "Privacy")

# ---------------- P2 ----------------
add("P2", "/", "Credentials bar", "src/app/page.tsx (credentials <dl>)",
    "The headline 'statistics' bar styles a year ('2022') and an event code ('TSB2026') as large numerals beside GPAs. Two of four 'metrics' are labels, not measures — a generic SaaS stat-strip pattern.",
    "Rendered: 4.00 | 3.751 | 2022 | TSB2026.", "desktop/component--credentials-bar-1440.jpg", "Low information density at the most valuable position.",
    "Looks like padding; a professor reads '2022' as filler.",
    "Replace with a compact 'Key facts' line or keep only verified, meaningful figures (MSc GPA, BSc CGPA) plus text items (publication, presentation with title).",
    "S", "No year or event code is presented as a numeric statistic.", "Visual design")
add("P2", "/", "Home page structure", "src/app/page.tsx",
    "Home page is 9,100 px tall at 1440×900 (≈10 screens) and 15,369 px at 390×844 (≈18 screens) across 8 numbered sections; content duplicates /research/ (framework), /experience/ (methods) and /photography/.",
    "evidence/page-metrics.json pageHeight; screenshots.", "desktop/home--1440x900.jpg; mobile/home--390x844.jpg", "Excessive scrolling on mobile.",
    "Key items (PhD direction, contact) sit far down; busy supervisors skim the first 1–2 screens.",
    "Reduce to ~5 sections: Hero → Current research → Projects → Publications & presentations → Doctoral interests/contact. Link out for methods, journey and photography.",
    "M", "Home ≤ ~6 screens on desktop and ≤ ~11 on 390 px; no section duplicated verbatim on another page.", "Information architecture")
add("P2", "/, /research/, /experience/, /cv/", "Skills presentation", "src/app/page.tsx §05; src/app/research/page.tsx 'How I work'; src/app/experience/page.tsx #competencies",
    "The same methods list is rendered four times (home §05, research 'How I work', experience competencies, CV); 'Microsoft Office' is listed among research methods on home and in the CV. The research framework figure also appears twice (home §02 and /research/).",
    "Visual review of screenshots; source sections.", "desktop/research--1440x900.jpg; desktop/experience--1440x900.jpg", "Repetition; long pages.",
    "Repetition reads as padding and dilutes the evidence-linked competencies table (the strongest version).",
    "Keep the evidence-linked table on one page (/experience/#competencies or a /skills section of /research/); show a 1-line method summary elsewhere with a link.",
    "S", "Each list of methods exists in one canonical place plus links.", "Information architecture")
add("P2", "/recognition/, /cv/", "Recognition list and certificate gallery", "src/content/awards.ts; src/app/recognition/page.tsx",
    "Minor items get the same visual weight as the scholarship: Agricultural Olympiad round-1 participation, a 2016 database-programming certificate, three 2020 Coursera courses, three 2019 photography exhibitions (one with issuer 'India'). A six-image certificate gallery dominates the page.",
    "awards.ts R04, R08, R09–R11; screenshot.", "desktop/recognition--1440x900.jpg", "Signal-to-noise is low.",
    "A committee notices that most 'recognition' is participation; it can read as padding.",
    "Lead with the scholarship and research presentation; collapse courses/photography into a short 'Other' list; drop R04/R08/R10 from the academic CV; keep certificate images behind a disclosure.",
    "S", "Academic honours appear first and dominate; non-academic items are visually secondary.", "Credibility")
add("P2", "/", "Project tiles", "src/components/research/ProjectTeaser.tsx (variant tile)",
    "Two of four home project tiles (perch, COVID-19) are dark typographic placeholders with a generic 'barcode' motif; the second most important project (perch transcriptomics) has no image at all.",
    "Screenshot of home §03.", "desktop/home--1440x900.jpg", "Looks unfinished.",
    "Placeholder art next to real photos reads as decoration rather than evidence.",
    "Use a real image (histology micrograph if approved, sampling photo) or a consistent text-only card style for all projects.",
    "S", "All project cards share one treatment; no generic motif stands in for a missing photo.", "Visual design")
add("P2", "/ (all pages for some items)", "Decorative 'premium' layer", "src/app/globals.css (.glass, .surface-dark grain, .bg-grid, glows); src/app/page.tsx; src/components/layout/SiteFooter.tsx",
    "Several generic AI/SaaS patterns: frosted-glass 'Currently' card covering the lower third of the portrait (≈35% on 390 px), pulsing 'Open to doctoral opportunities' pill, grid + radial glow backgrounds on hero and every page header, gradient top-bars on cards, giant 7%-opacity footer wordmark, film-grain texture.",
    "Visual review; mobile crop shows card over portrait.", "issues/hero-card-over-portrait-390.jpg", "Distraction; portrait partly hidden.",
    "Undercuts the 'calm Oxford editorial' direction; reads as template rather than scholarship.",
    "Retain: palette, serif/sans pairing, cards for publications. Refine: move 'Currently' text below the portrait. Remove: ping animation, grid/glow on inner page headers, footer wordmark, grain.",
    "S", "No glass/glow/grain effects remain except where they convey information; portrait unobstructed.", "Visual design")
add("P2", "/, /about/", "Portrait", "public/images (hero image); src/app/page.tsx; src/app/about/page.tsx",
    "The only portrait is an informal field photograph (red T-shirt, holding a lamb, rice field). It is authentic and relevant to animal science but not a professional head-and-shoulders portrait; the same image is reused on About.",
    "Screenshots.", "desktop/component--hero-above-fold-1440.jpg", "—",
    "International committees expect a neutral professional portrait; the field photo works better as a secondary image.",
    "Ask Jahid for a recent professional portrait (plain background, good light); move the field photo to About/Experience.",
    "XS (asset from Jahid)", "Hero uses a professional portrait; field photo kept as context.", "Visual design")
add("P2", "Header (all pages)", "Navigation", "src/lib/navigation.ts; src/components/layout/SiteHeader.tsx",
    "Education and Academic CV are not in the primary navigation (only in mobile panel/footer); on Education, Recognition, Photography and CV no header item is marked current (breadcrumb present, so only partial).",
    "T-matrix 'Active nav for secondary pages' PARTIAL; navigation.ts.", "", "Education is one of the first things a committee looks for.",
    "Extra effort to find degrees/GPA.",
    "Primary nav: Research · Publications · Experience · Education · About · Contact + CV button. Fold Recognition into Experience/Education and Photography into About.",
    "S", "Education reachable in one click from every page; current page indicated.", "Information architecture")
add("P2", "/experience/", "Mentor entry E06", "src/content/experience.ts (E06)",
    "Mentoring is dated 'September 2023 – September 2024' while the candidate's own site describes a three-day bootcamp. The 12-month span may overstate the commitment.",
    "Live Google Site imagen page: 'The three-day bootcamp took place…'.", "desktop/experience--1440x900.jpg", "—",
    "Period inflation, even if unintended, is the kind of discrepancy reviewers spot.",
    "Confirm the actual mentoring period; if it was the bootcamp plus follow-up, say so ('3-day bootcamp, Sept 2023, with follow-up mentoring to …').",
    "XS", "Dates match a document or are described precisely.", "Content accuracy")
add("P2", "/education/, /cv/", "English language test", "src/content/education.ts (languageTests)",
    "IELTS 7.0 (November 2023) is shown without noting that IELTS results are normally accepted for two years; for 2027 intakes it will have expired.",
    "education.ts; info-needed #13.", "", "—", "Admissions may require a valid test; showing an expired one without context invites a question.",
    "Add 'valid until Nov 2025' or plan a retake and update.", "XS", "Language test shown with validity or replaced.", "Content accuracy")
add("P2", "/, OG/meta, /cv/", "Identity label", "src/content/profile.ts (identity); src/app/layout.tsx (title)",
    "Identity 'Animal Genomics & Comparative Transcriptomics' and title 'Animal Genomics & Transcriptomics Researcher' slightly overstate: the work is transcriptomics (RNA-seq) in two species, not genome-level (DNA) analysis, and not a comparative study across species.",
    "profile.identity; research.ts P01/P02.", "", "—", "A genomics PI may test the 'genomics' claim in interview.",
    "Use 'Animal transcriptomics and molecular genetics' (or similar) until DNA-level work exists; keep 'genomics' as an interest.",
    "XS", "Headline identity matches documented methods.", "Content accuracy")
add("P2", "Multiple", "Pending factual confirmations", "private-source/audit/05-information-needed.md",
    "Other open source conflicts affect visible text: MSc thesis start (Apr 2025 vs Apr 2026; site neutral), BAU RA dates and permission, thesis supervisor (not shown), LinkedIn URL (withheld), institutional email visibility.",
    "Reconciliation D01, D08, D10, D16; info-needed #4, #6, #7, #8, #15.", "", "—", "Unresolved discrepancies between CV and site.",
    "Send the questionnaire to Jahid; update content files; regenerate CV PDF.",
    "S", "All open D-items closed or explicitly withheld.", "Content accuracy")
add("P2", "Repository", "Version control", ".git",
    "All work (≈40 paths: src/, scripts/, tests/, docs/) is uncommitted on top of the 'Initial commit from Create Next App'; AGENTS.md from the template is deleted in the working tree.",
    "git status --short: 44 entries; git log: 1 commit.", "", "Risk of losing the whole site.", "—",
    "Commit the current state on a branch after review (private-source stays git-ignored); add a CI check running lint, typecheck, tests and the privacy scan.",
    "XS", "Clean working tree; CI green.", "Code quality")

# ---------------- P3 ----------------
add("P3", "All (≥1024 px)", "Site masthead strip", "src/components/layout/SiteHeader.tsx",
    "axe best-practice 'region': the navy affiliation strip above the header is outside any landmark (16 pages at 1440 px).",
    "evidence/axe-results.json.", "", "Screen-reader users may miss it.", "—",
    "Move the strip inside <header> (or give it role=note within banner).", "XS", "axe 'region' = 0.", "Accessibility")
add("P3", "/education/", "Coursework region", "src/app/education/page.tsx",
    "axe best-practice 'landmark-unique': #coursework section and the table's role=region share the same accessible name.",
    "evidence/axe-results.json.", "", "Duplicate landmark names in rotor.", "—",
    "Rename one (e.g. region 'Coursework table, scrollable').", "XS", "axe 'landmark-unique' = 0.", "Accessibility")
add("P3", "All (≥1024 px)", "Primary navigation", "src/components/layout/SiteHeader.tsx",
    "With root font-size 200% (text-only zoom) at 1280 px the desktop nav does not collapse and overflows by 173–179 px; the nav switch is viewport-width based only.",
    "func T054; probe: NAV right=1453 at 1280 px.", "issues/text-200pct-home-1280.jpg", "Users who enlarge text (not page zoom) get horizontal scrolling.",
    "—", "Switch to the menu button based on content width (container query) or allow the nav to wrap.", "S",
    "At 200% text-only zoom no horizontal scroll at 1280 px.", "Accessibility")
add("P3", "All", "Small labels", "src/app/globals.css (.eyebrow etc.)",
    "Uppercase eyebrow labels render at 11 px (CURRENTLY, CURRENT RESEARCH, STATUS, POSITION) and meta at 12 px.",
    "evidence/page-metrics.json minFontPx = 11.", "", "Hard to read for some users.", "—", "Minimum 12–13 px for labels; reduce letter-spacing.", "XS",
    "No visible text below 12 px.", "Typography")
add("P3", "/", "Home: photography band", "src/app/page.tsx §07",
    "A full-width dark section with four nature photographs and mentoring links sits between the academic journey and contact.",
    "Screenshot.", "desktop/home--1440x900.jpg", "—", "Competes with research for attention near the call to action.",
    "Reduce to one line with a link, or move to About.", "XS", "Photography occupies ≤ ½ screen on home.", "Visual design")
add("P3", "/, /about/", "Structured data", "src/app/layout.tsx; src/app/page.tsx (JsonLd)",
    "Home emits two separate Person nodes (inside ProfilePage and standalone) without @id linking; sameAs includes Flickr (non-academic); no ORCID.",
    "JSON-LD dump of out/index.html.", "", "—", "Weaker entity consolidation for search engines.",
    "Give Person an @id and reference it from ProfilePage/ScholarlyArticle; add ORCID; consider removing Flickr from sameAs.", "XS",
    "One Person entity with @id; Rich Results test passes.", "SEO")
add("P3", "Repository", "Comments", "src/content/profile.ts:3; contact.ts:4; research.ts:9; publications.ts:5",
    "Code comments point to docs/content-reconciliation.md and docs/publication-verification.md, which do not exist (the material lives in private-source/audit/).",
    "ls docs/.", "", "—", "—", "Update the comments to the real paths (or to docs/content-management.md).", "XS", "No dangling doc references.", "Code quality")
add("P3", "Repository", "Dead code", "src/content/experience.ts:175 (experienceGroups)",
    "experienceGroups is exported but unused (numbering 01, 02, 03, 05); the experience page hard-codes section numbers and titles instead.",
    "grep experienceGroups → 1 hit (definition).", "", "—", "—", "Drive the page from experienceGroups or delete it.", "XS", "No unused exports.", "Code quality")
add("P3", "/research/, /research/covid-…/", "Voice", "src/content/research.ts (P03.summary)",
    "Project summaries are first-person, except P03 ('with Jahid Hasan as third author').",
    "research.ts.", "", "—", "Inconsistent voice.", "'…; I am third of five authors.'", "XS", "One voice across project texts.", "Language")
add("P3", "/, /research/", "Teaser truncation", "src/components/research/ProjectTeaser.tsx:28",
    "line-clamp-3 cuts summaries mid-phrase ('including goat ovary…', 'to…').", "Screenshot.", "desktop/home--1440x900.jpg", "—", "—",
    "Write 1-sentence teaser fields (≤ 120 chars) instead of clamping summaries.", "XS", "No mid-sentence ellipses.", "Language")
add("P2", "/, /research/[slug]/, /experience/, /photography/", "Web fonts and LCP (mobile)", "src/app/layout.tsx (Newsreader 400/500 normal+italic, Inter); src/components/layout/SiteHeader.tsx",
    "Lighthouse mobile lab LCP is 3.26 s on home (target ≤ 2.5 s) and 2.70–2.79 s on the poultry project, experience and photography pages (2.27–2.38 s on research, publications, education). The home LCP element is the serif wordmark in the header, which waits for the Newsreader web font; Lighthouse also reports ~240 ms render-blocking CSS. Pages load 168–225 KB of fonts.",
    "evidence/lighthouse/summary.json (2 runs each where valid); LCP element 'header#site-header … span.font-serif'; evidence/resource-weights.json.", "", "Slower perceived load on mid-range phones.", "—",
    "Preload the single Newsreader weight used above the fold; use a metric-matched fallback (size-adjust) or font-display: optional for the wordmark; drop unused italic 500; subset fonts.",
    "S", "Mobile lab LCP ≤ 2.5 s on all audited pages (median of 3 runs); fonts ≤ 120 KB on home.", "Performance")
add("P3", "All", "Client JavaScript", "src/components (SiteHeader, Gallery, CopyButton are client components)",
    "≈125 KB (compressed) of JS on every page for three small interactive components on a static site.", "evidence/resource-weights.json.", "", "—", "—",
    "Acceptable; optionally lazy-load Gallery and keep header interactivity minimal.", "M", "—", "Performance")
add("P3", "/publications/", "Publication entry", "src/content/publications.ts (abstract: null)",
    "No abstract or link to it is shown (Crossref holds the publisher abstract); summary is a paraphrase. Publisher PDF link is behind a bot challenge for automated clients (works in browsers).",
    "Crossref API 200 with abstract; curl mahj.org.my → 401 challenge.", "", "—", "Minor.",
    "Add 'Abstract' disclosure quoting the published abstract with attribution (check licence) or link to the article landing page.", "XS", "Abstract or abstract link present.", "Publications")
add("P3", "/experience/", "Experience page length", "src/app/experience/page.tsx",
    "8,530 px at 1440 px; a 10-image masonry gallery sits between Training and Competencies, and the evidence column repeats the same project link up to 10 times.",
    "page-metrics; screenshot.", "desktop/experience--1440x900.jpg", "Long scroll.", "—",
    "Move gallery to the end or behind a link; group competencies by project to avoid repeated links.", "S", "Page ≤ ~5,500 px at 1440.", "Information architecture")
add("P3", "/experience/", "Private tutor entry", "src/content/experience.ts (E04)",
    "Displays 'Dates not specified'.", "Screenshot.", "", "—", "Looks incomplete.", "Add dates or drop the entry from the academic site (keep in CV if desired).", "XS", "No 'not specified' text.", "Content")
add("P3", "/education/", "Coursework terms", "src/content/education.ts (graduateCoursework.term)",
    "Terms use Thai academic-year labels ('Trimester 3, 2024') for courses taken after a February 2025 start, without explanation on the page.",
    "education.ts comment; screenshot.", "desktop/education--1440x900.jpg", "Confusing to international readers.", "Looks like courses before admission.",
    "Add a one-line note or convert to calendar months.", "XS", "Terms understandable without local knowledge.", "Content")
add("P3", "Header (mobile)", "CV access", "src/components/layout/SiteHeader.tsx",
    "At 390 px the header shows only the menu button; the CV download is inside the menu and in hero CTAs.", "func T051.", "mobile/component--hero-above-fold-390.jpg", "One extra tap.", "—",
    "Acceptable; optionally add a compact 'CV' link beside the menu button.", "XS", "—", "UX")
add("P3", "Footer", "Last updated", "src/components/layout/SiteFooter.tsx",
    "No 'last updated' date on the site (only on the CV page).", "Screenshot.", "", "—", "Freshness signal missing.", "Add 'Updated Month YYYY' from a content constant.", "XS", "Date visible in footer.", "Content")
add("P3", "Hosting", "Content-Security-Policy", "scripts/headers/headers.mjs",
    "script-src includes 'unsafe-inline' (required by Next static-export inline bootstrap).", "curl -I.", "", "—", "—",
    "Acceptable for a static site; consider hashes if the host supports them.", "M", "—", "Security")
add("P3", "/contact/", "Institutional email", "src/content/contact.ts (showInstitutionalEmail:false)",
    "Only a Gmail address is shown. A current SUT address (if any) would signal affiliation; the PSTU student address is correctly hidden.",
    "contact.ts.", "", "—", "Institutional email adds credibility for supervisors.", "Ask Jahid for an SUT address; show it as primary if active.", "XS", "—", "Credibility")
add("P3", "/about/, /research/[slug]/", "Body text measure", "src/app/about/page.tsx; src/app/research/[slug]/page.tsx",
    "Long-form paragraphs run at about 78–87 characters per line at 1440 px (measured from line boxes), above the 60–75 range that is comfortable for sustained academic reading.",
    "Line-box measurement: About bio 78–87 ch/line (w=772 px); poultry project 83–86 ch/line (w=729 px).", "desktop/about--1440x900.jpg", "Slightly harder reading.", "—",
    "Cap prose at max-width ~65ch (the .prose-academic class already defines 68ch but is not applied to these blocks).", "XS", "Long-form text ≤ 75 ch/line.", "Typography")
add("P3", "/research/climbing-perch-…/, /research/, /cv/", "Scientific name formatting", "src/content/research.ts (P02 title, overview); CvDocument",
    "The binomial 'Anabas testudineus' is never italicised (0 <em>/<i> occurrences in the built page); titles and overview are plain strings.",
    "grep on out/research/climbing-perch-gonad-transcriptomics/index.html.", "desktop/project-perch--1440x900.jpg", "—", "Breaks a basic biological-writing convention that reviewers notice.",
    "Allow inline emphasis in content (e.g. *Anabas testudineus* rendered via a tiny formatter) for titles, body and CV.", "S", "All binomials italic in HTML and PDF.", "Language")
add("P3", "/, /publications/, /research/[slug]/ (mobile)", "Secondary text links as touch targets", "src/components/publications/PublicationEntry.tsx; src/components/research/ResearchFramework.tsx; SiteFooter",
    "On touch viewports, standalone text links (DOI, BibTeX, RIS, Copy citation, framework project links, 'Back to top') are 20 px tall (42–57 such targets per viewport). They meet WCAG 2.2 SC 2.5.8 only through the spacing exception (not confirmed by measurement of every neighbour) and fall well below the 44 px platform guideline.",
    "evidence/page-metrics.json targetsUnder24 (e.g. 'RIS 44×20', 'DOI 47×20' at 390×844).", "mobile/publications--390x844.jpg", "Mis-taps on phones.", "—",
    "Give action links min-height 44px (padding) on coarse pointers; keep the visual style.", "XS", "All standalone links ≥ 44 px tall at ≤ 768 px with pointer: coarse.", "Accessibility")
add("P3", "/", "Home credentials bar and timeline data", "src/app/page.tsx:36-55, 208",
    "The home page hard-codes academic facts (GPA figures, degree names, years, TSB2026 text) in page.tsx instead of reading src/content, breaking the single-source principle used everywhere else; a GPA or title change must be edited in two places.",
    "page.tsx lines 37–40 (credentials), 45–53 (journey), 208 (conference line).", "", "—", "Risk of the home page contradicting the CV after an update.",
    "Derive credentials and journey from education.ts / publications.ts / experience.ts (or a small highlights.ts validated by validateContent).", "S",
    "No academic fact literal remains in page components.", "Code quality")

with open("./audit/20-MASTER-ISSUE-REGISTER.csv", "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=list(I[0].keys())); w.writeheader(); w.writerows(I)
json.dump(I, open("scripts/qa/issues.json", "w"), indent=1)
from collections import Counter
print(len(I), Counter(x["severity"] for x in I))
