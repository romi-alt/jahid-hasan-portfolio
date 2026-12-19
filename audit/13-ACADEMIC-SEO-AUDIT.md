# 13 — Academic SEO and discoverability

**Important context.** The audited build is a **staging build**. `NEXT_PUBLIC_SITE_URL` is unset, so the build deliberately emits `noindex, nofollow`, `robots.txt: Disallow: /`, an empty sitemap and no canonical URLs. This is correct for staging. It means indexability cannot be assessed until a production build exists (AUD-005). No indexing or ranking is guaranteed.

| Item | Finding | Status |
|---|---|---|
| Page titles | Unique on all 16 pages; pattern "‹Page› \| Jahid Hasan"; home "Jahid Hasan \| Animal Genomics & Transcriptomics Researcher" (wording, AUD-020) | ✅ / ⚠️ |
| Meta descriptions | Present and page-specific (e.g. Experience: "Research, teaching, laboratory training…") | ✅ |
| Canonical | Emitted only when `SITE_URL` is set; absent in staging | ⛔ until production |
| Open Graph / Twitter | Title, description, 1200×630 image, alt text. **Image URL resolves to `http://localhost:3000/og/og-default.png`** in this build | ❌ in staging (AUD-005) |
| sitemap.xml | Empty in staging; generates 15 URLs when the site URL is set (per `src/app/sitemap.ts`) | ⛔ until production |
| robots.txt | `Disallow: /` in staging | ⛔ until production |
| Heading semantics | One H1 per page; logical outline | ✅ |
| Image alt | 100% present | ✅ |
| Internal linking | Strong: breadcrumbs, related projects, evidence links, footer | ✅ |
| Structured data | `WebSite`, `ProfilePage`→`Person`, standalone `Person` (jobTitle, alumniOf, affiliation, sameAs), `ScholarlyArticle` (authors, DOI, ISSN, periodical), `ResearchProject`, `BreadcrumbList` | ✅ broad coverage; ⚠️ duplicate Person without `@id` (AUD-028); ⚠️ unverified `funder` (AUD-003) |
| sameAs | ResearchGate, Flickr. **No ORCID or Google Scholar** | ❌ (AUD-004) |
| `EducationalOrganization` / `Organization` | Present as `CollegeOrUniversity` in `alumniOf` and `affiliation` | ✅ |
| Publication discoverability | The article is discoverable through its DOI, Crossref and OpenAlex. The site's `ScholarlyArticle` adds a link from the person to the article | ✅. `citation_*` tags are not needed, because the full text is not hosted here |
| Name consistency | "Jahid Hasan" everywhere. The ORCID record found uses "Md. Jahid Hasan" (ownership unconfirmed); decide on one public form of the name | ⚠️ |
| Topic keywords | "RNA-seq", "transcriptomics", "heat stress", "breeder hens", "Black Bengal goat" and "climbing perch" appear in body text and titles. "Animal breeding" is absent (AUD-006) | ⚠️ |
| Duplicate metadata | None found | ✅ |
| Broken URLs | 0 broken internal links; 0 unresolved anchors (T016–T017) | ✅ |
| `lang` | `en-GB` | ✅ |
| AI-assisted discovery | Clean semantic HTML, JSON-LD and a plain-text CV help language-model retrieval. An ORCID would let tools disambiguate a common name | ⚠️ |

**Readiness:** about 70% of the work is in place in the code. The remaining blockers are a production domain, an ORCID, and checks of the sitemap, robots and absolute OG URLs after building with `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_ALLOW_INDEXING=true`.
