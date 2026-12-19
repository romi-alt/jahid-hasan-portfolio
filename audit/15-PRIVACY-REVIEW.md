# 15 — Privacy and professional presentation (passive review)

**Method.**
- Inspection of the built output (`out/`), the CV PDF text (pypdf), image metadata (Pillow EXIF) and project configuration.
- The project's privacy scanner, run with the private denylist.

No intrusive testing was done, and no attempt was made to reach restricted resources. This report contains no private identifiers.

| Check | Result |
|---|---|
| Privacy scan (generic patterns plus 18 exact private identifiers) over 251 public files | ✅ Passed |
| Student ID, birth date, transcript verification codes, national ID, passport data | ✅ Not present (scanner + manual review) |
| Phone numbers in HTML or the CV PDF | ✅ None |
| Home address | ✅ Only city and country ("Nakhon Ratchasima, Thailand") |
| Referees' details | ✅ None. The CV says "References available on request" |
| Institutional student email | ✅ Not published (`showInstitutionalEmail: false`) |
| Public email | Gmail address, by design. It appears on every page (header/footer/JSON-LD, 138 occurrences in the HTML), which increases spam harvesting. **Acceptable**; optional mitigation: show it fully only on Contact |
| Unredacted transcript or combined application PDF | ✅ Not published. The originals stay in `private-source/` (gitignored and excluded from the clean ZIP) |
| Image EXIF (GPS, device) | ✅ None of the published WebP files carry EXIF |
| Certificates shown | Five certificate images (GenU, Coursera ×3, SunsGraphian, Natore). They carry the candidate's name and **issuers' printed signatures**, which is normal for public certificates. The BTEB certificate (contains identifiers) is correctly withheld |
| People in photographs | ⚠️ Consent of identifiable people (lab sessions, goat handling, imaGen bootcamp) is **unconfirmed**. Photos of children from the old site are correctly excluded (AUD-009) |
| Photograph ownership | ⚠️ Credited "Jahid Hasan"; confirmation pending (AUD-009) |
| Publication PDF copyright | ✅ No PDF is hosted. The site links to the publisher |
| Unpublished data (qPCR, gels, Ct values) | ✅ Withheld |
| Inappropriate academic representations | ⚠️ Unverified funders shown as fact (AUD-003); identity label overstates "genomics" (AUD-020). Otherwise conservative (no "champion" claim; Coursera described as non-credit) |
| Configuration | `.gitignore` excludes `/private-source/`, `*.zip` and test output. No secrets or `.env` files in the repository. There is no analytics or tracking ("No tracking or analytics" in the footer is accurate: no third-party requests in 144 page loads) |
| Audit artefacts | `audit/` contains only public-site screenshots, public benchmark screenshots and derived metrics. Scanned with the privacy scanner before zipping (see `MASTER-AUDIT-REPORT.md` §K) |
