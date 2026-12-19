# 08 — Academic content and language audit

**Scope.** All text in `src/content/*.ts` and the inline copy in page components, read in the rendered site.

**Overall.** The writing is clear, specific and largely free of hype:
- no spelling errors were found
- no placeholder text was found
- British spelling is used consistently (characterisation, behaviour)
- the first person is used consistently in the biography and project texts

The issues are about accuracy and precision, not grammar.

## Correction table

| Page | Existing text | Problem | Recommended text | Reason |
|---|---|---|---|---|
| Home hero, meta, OG | "Animal Genomics & Comparative Transcriptomics" / "Animal Genomics & Transcriptomics Researcher" | Overstates DNA-level genomics; the work is not a comparative-transcriptomics study | "Animal transcriptomics and molecular genetics" | Match the documented methods (AUD-020) |
| /research/whey-…/, /research/ listing, CV | "Funding: UNICEF" / "Funded by UNICEF" | Unverified funder stated as fact | Remove, or "Reported funder: UNICEF (unverified)" | AUD-003 |
| /research/poultry-…/, CV | "Funded by the Suranaree University Research Committee" | Exact name unconfirmed | Confirm the grant name with Jahid | AUD-003 |
| /research/covid-…/ | "Published in the Malaysian Animal Husbandry Journal (2022), with Jahid Hasan as third author." | Third person in a first-person site | "…(2022); I am the third of five authors." | Voice (AUD-031) |
| /research/climbing-perch-…/ | "Anabas testudineus" (roman) | Binomials must be italic | *Anabas testudineus* | AUD-044 |
| /research/climbing-perch-…/ | "Ongoing — research project", "Since 2025" | Possibly outdated (the old site says May 2025 – July 2026) | Use the confirmed dates and status | AUD-002 |
| /publications/ | "Oral presentation, TSB2026" | No title | "‹Title›. Oral presentation, TSB2026, Khon Kaen, 23–24 Nov 2026 (with ‹co-authors›)" | AUD-001 |
| Home §07 | "Looking closely, outdoors and with others" | Vague, marketing-like heading | "Beyond the lab: photography and mentoring" | Clarity |
| Home §05, CV | "Microsoft Office" among research methods | Not a research method; dilutes the list | Delete (keep in CV "Software" only if needed) | Signal-to-noise |
| /experience/ | "Dates not specified" | Reads as incomplete | Add years, or drop from the site | AUD-037 |
| /experience/ E06 | "September 2023 – September 2024" | Possibly overstates a 3-day bootcamp | "Mentor, 3-day bootcamp (Sept 2023)[, with follow-up mentoring to …]" | AUD-018 |
| /recognition/ R10 | Issuer "India" | Not an issuer | Name the organiser, or remove | Precision |
| /education/ | "Trimester 3, 2024" (for a course after a Feb 2025 start) | Local academic-year label | "Trimester 3, academic year 2024 (May–Aug 2025)" or a note | AUD-038 |
| Home, teasers | "…including goat ovary…" | Truncated mid-phrase by line-clamp | Write a dedicated one-sentence teaser | AUD-032 |
| /research/ "How I work" | "Nucleic-acid work from tissue to qPCR validation." | Fine | — | — |
| /about/ | "I do not yet have laboratory experience in neuroscience or cell culture" | **Good practice.** Keep | — | Honest scope |

**Scientific terminology check:**
- RNA-seq, qPCR, RT-qPCR, GO/KEGG, HISAT2, SAMtools, featureCounts and CASA are all used correctly.
- "Differential gene expression analysis in R" is correct, and leaves the package unspecified, as the evidence requires.
- "Gene-level read counting" is correct.

## Improved sample copy (uses only verified facts; items in ‹ › need Jahid's input)

**Homepage headline.** Jahid Hasan. Animal transcriptomics and molecular genetics.

**Hero description.** I am an MSc researcher at Suranaree University of Technology, Thailand. My thesis uses RNA-seq and qPCR to ask whether heat stress and antioxidant supplementation in breeder hens change gene expression in the liver of their chicks. I am looking for a PhD position from ‹intake year›.

**Academic biography (short).** I trained in Animal Husbandry at Patuakhali Science and Technology University (CGPA 3.751/4.00). I then spent ten months as a research assistant in reproductive biotechnology at Bangladesh Agricultural University, working with goat ovaries, follicles and semen. Since February 2025 I have been an MSc student in Animal Technology and Innovation at Suranaree University of Technology (GPA 4.00/4.00). My thesis examines maternal effects of heat stress on the offspring liver transcriptome. I also contributed to a transcriptomic and histological study of climbing perch gonads, and I teach undergraduate molecular genetics practicals.

**Research statement.** Animals inherit more than genes from their parents: the conditions a mother experiences can shape her offspring's physiology. My work asks how such environmental signals, heat stress in particular, are reflected in gene expression, and which genes and pathways might mediate the response. I combine bench work (RNA extraction, cDNA synthesis, qPCR) with a command-line RNA-seq workflow (quality control, alignment, read counting, differential expression, GO/KEGG enrichment).

**Research interests (tiered).**
- **Current research:** transcriptomics of environmental stress; maternal effects; gene expression in liver and gonads.
- **Documented experience:** reproductive biology of goats and fish (follicles, semen, gonadal histology).
- **Training:** molecular genetics for animal breeding; experimental design; omics and systems biology (MSc coursework).
- **Emerging interests (no experience yet):** neuroendocrine regulation of stress and reproduction; cell-based models.

**Future PhD direction (template; questions must come from Jahid).** For a PhD I want to ‹follow heat-stress responses across tissues and developmental stages / link expression changes to trait variation in livestock›. Questions I would like to pursue include ‹Q1› and ‹Q2›. I am looking for groups working on ‹functional genomics of livestock / stress physiology / reproductive genomics› that combine wet-lab and computational work.

**Contact invitation.** I welcome messages from researchers working on livestock functional genomics, stress biology or reproductive genomics, about doctoral positions or collaboration. My CV is available as a PDF.
