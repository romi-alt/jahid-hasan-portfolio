"""Builds session-01/ISSUE-REGISTER-UPDATED.csv from the audit register plus Session 01 status and evidence."""
import csv
S = {
"AUD-001": ("Partial", "TSB2026 is no longer a headline credential. It is listed neutrally as 'Conference presentation 2026, oral presentation, TSB2026 International Conference' with date and venue (home, publications, recognition, CV). No title is invented.", "Jahid supplies title, authors, presenting author (questionnaire Q1)."),
"AUD-002": ("Partial", "Climbing perch is shown neutrally as 'Research project' (no 'Ongoing' label, no 'Since 2025'); the claim of a full RNA-seq workflow is gone from the page (content-preservation report).", "Dates, status, institution, PI and Jahid's exact role (Q2)."),
"AUD-003": ("Resolved", "funding is null for all four projects in src/content/research.ts; the two unverified funders (P01, P04) no longer render on /research/*, /cv/ or in JSON-LD.", "Re-add only with a document (Q3)."),
"AUD-004": ("Deferred", "Deliberately not fixed: no ORCID, Scholar or LinkedIn link was created. sameAs keeps ResearchGate and Flickr only.", "Jahid confirms or registers an ORCID (Q4)."),
"AUD-005": ("Deferred", "Not deployed by design. Staging build keeps noindex; Lighthouse is-crawlable fails by design (SEO 54-66).", "Choose domain; production build flags (Q12)."),
"AUD-006": ("Partial", "About and home now state breeding exposure as training only (AI course, Central Cattle Breeding internship, two graduate breeding courses) and breeding/QG only as prospective interest.", "Jahid decides whether breeding/QG is a PhD target (Q6)."),
"AUD-007": ("Partial", "Home section 'Looking ahead' (doctoral research interests, contact CTA) added; About retains the interests paragraph.", "Intake year and concrete questions from Jahid (Q5)."),
"AUD-008": ("Deferred", "No artefact exists to add. The RNA-seq workflow figure on the thesis page is a methods illustration with no data, labelled as such.", "TSB2026 abstract, thesis proposal summary or public code (Q1, Q8)."),
"AUD-009": ("Deferred", "Consent cannot be verified from here. Galleries sit behind disclosures but no image was removed.", "Photo ownership and consent (Q7)."),
"AUD-010": ("Resolved", "Credentials stat strip removed; the home page has a 3-cell 'current degree / first degree / scholarship' fact block with real figures only.", ""),
"AUD-011": ("Resolved", "Home reduced from 8 to 6 sections. Height 9,100 -> 6,879 px desktop (-24.4%) and 15,369 -> 10,973 px mobile (-28.6%) (session-01/screenshots/*/heights.json).", "Further shortening optional."),
"AUD-012": ("Partial", "Home shows one 'Selected techniques' panel linking to Experience. The conceptual figure appears twice in different forms (home orbit, /research/ framework). Methods still also appear in Experience and the CV by design. Microsoft Office removed.", ""),
"AUD-013": ("Resolved", "Recognition leads with scholarship and the research presentation (tier field); certificates are in a disclosure; the CV filters entries by inCv, dropping R04/R08/R10-type items.", ""),
"AUD-014": ("Resolved", "Typographic placeholder tiles and the barcode motif are gone; home no longer has project tiles; /research/ project rows use each project's real photograph (src/app/research/page.tsx).", ""),
"AUD-015": ("Resolved", "Frosted Currently card, ping pill, grid/glow backgrounds and card gradient bars removed in the new identity (grep finds no animate-ping, bg-grid or glass classes).", ""),
"AUD-016": ("Deferred", "Portrait is still the authentic field photograph (now circular). No new portrait was invented.", "Professional portrait (Q7)."),
"AUD-017": ("Resolved", "Primary nav: Research, Publications, Experience, Education, About, Contact plus CV button; Recognition and Photography are marked under Experience and About (src/lib/navigation.ts). e2e passes.", ""),
"AUD-018": ("Partial", "Mentor period changed to '2023 cohort' and the three-day bootcamp is described.", "Confirm actual period (Q9)."),
"AUD-019": ("Partial", "IELTS is still shown with its date and no expiry statement; a content comment flags it. No claim of validity added.", "Retake plan or valid-until date (Q10)."),
"AUD-020": ("Resolved", "Identity is 'Animal Science & Transcriptomics'; hero statement describes RNA-seq in poultry; 'genomics' remains only as an interest.", ""),
"AUD-021": ("Partial", "Neutral wording kept for every disputed fact; all open items listed in the questionnaire.", "Questionnaire answers."),
"AUD-022": ("Resolved", "Work is committed on main (Session 01 commits). CI workflow not added.", "Optional: add CI running lint, tsc, tests, privacy scan."),
"AUD-023": ("Resolved", "The navy affiliation strip no longer exists; axe finds no region violations on 12 routes at 1280 and 390.", ""),
"AUD-024": ("Resolved", "Table region renamed 'Coursework table (scrollable)'; matrix T057 passes.", ""),
"AUD-025": ("Resolved", "Header collapses by container query. Matrix T054 passes (0 px overflow at 200% text); grid column gaps made zoom-safe; 320 px reflow has 0 overflow on 15 routes.", ""),
"AUD-026": ("Resolved", "Eyebrow labels 12 px (0.75rem, was 11 px), meta 13 px, framework node labels raised to 12 px; no text below 12 px remains in src.", ""),
"AUD-027": ("Resolved", "The dark photo band between journey and contact was removed from the home page.", ""),
"AUD-028": ("Resolved", "Person @id added and referenced; no duplicate Person node.", "ORCID in sameAs once confirmed."),
"AUD-029": ("Resolved", "Comments now point to private-source/audit/02-content-reconciliation.md, which exists offline.", ""),
"AUD-030": ("Resolved", "experienceGroups drives the Experience page.", ""),
"AUD-031": ("Resolved", "P03 text reads 'I am the third of five authors'.", ""),
"AUD-032": ("Resolved", "No line-clamp remains in src.", ""),
"AUD-033": ("Resolved", "Lab LCP 0.82 s median on home mobile (3 runs, 0.82-0.83 s), 0.83-1.29 s on 7 other mobile pages (was 2.3-3.3 s). Single Manrope family.", "Lab data only; field data needs deployment."),
"AUD-034": ("Accepted", "Unchanged by design (small interactive components).", ""),
"AUD-035": ("Deferred", "No abstract disclosure added (licence not checked).", "Optional."),
"AUD-036": ("Resolved", "Experience 8,530 -> 6,007 px desktop (-29.6%) and 13,866 -> 9,290 mobile (-33.0%); galleries in disclosures; evidence links de-duplicated.", ""),
"AUD-037": ("Resolved", "The undated tutor entry is hidden (public:false) and filtered from the CV.", "Dates needed to re-show (Q9)."),
"AUD-038": ("Resolved", "A coursework term note explains the Thai trimester labels on /education/.", ""),
"AUD-039": ("Resolved", "A compact CV button sits beside the menu button at 390 px; matrix T051 passes.", ""),
"AUD-040": ("Resolved", "Footer shows 'Updated December 2026' from profile.lastUpdated.", ""),
"AUD-041": ("Accepted", "unsafe-inline remains (Next static export).", ""),
"AUD-042": ("Deferred", "No SUT address invented.", "Q11."),
"AUD-043": ("Resolved", "Prose measure 56ch: median 71 characters per line (max 78) vs median 87 (max 98) before, measured from line boxes on 4 pages.", ""),
"AUD-044": ("Resolved", "*italic* formatter in src/lib/rich.tsx; binomials render in <em>.", ""),
"AUD-045": ("Partial", "Standalone text links are still 19-22 px tall on touch (DOI, Conference website, project links); they rely on the WCAG 2.2 SC 2.5.8 spacing exception. Buttons are >= 44 px.", "Add min-height to standalone links on coarse pointers."),
"AUD-046": ("Resolved", "Home facts are derived from src/content/highlights.ts, which reads education/experience/awards/skills.", ""),
}
rows = list(csv.DictReader(open("audit/20-MASTER-ISSUE-REGISTER.csv")))
fields = ["id","severity","category","route","description","session01_status","session01_evidence","remaining_action"]
with open("session-01/ISSUE-REGISTER-UPDATED.csv","w",newline="") as f:
    w = csv.DictWriter(f, fieldnames=fields); w.writeheader()
    for r in rows:
        st, ev, rem = S[r["id"]]
        w.writerow({**{k: r[k] for k in ["id","severity","category","route"]}, "description": r["description"][:300], "session01_status": st, "session01_evidence": ev, "remaining_action": rem})
from collections import Counter
print(Counter(v[0] for v in S.values()), len(S))
