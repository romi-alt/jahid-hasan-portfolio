# Changed-file inventory (Session 01)

Generated from `git diff --name-status fe616a6 HEAD` (initial commit to now), excluding `session-01/` and `audit/` evidence files. A=added, M=modified, D=deleted.

## src/app

```
A	src/app/about/page.tsx
A	src/app/contact/page.tsx
A	src/app/cv/page.tsx
A	src/app/education/page.tsx
A	src/app/experience/page.tsx
D	src/app/favicon.ico
M	src/app/globals.css
A	src/app/icon.svg
M	src/app/layout.tsx
A	src/app/manifest.ts
A	src/app/not-found.tsx
M	src/app/page.tsx
A	src/app/photography/page.tsx
A	src/app/publications/page.tsx
A	src/app/recognition/page.tsx
A	src/app/research/[slug]/page.tsx
A	src/app/research/page.tsx
A	src/app/robots.ts
A	src/app/sitemap.ts
```

## src/components

```
A	src/components/cv/CvDocument.tsx
A	src/components/gallery/Gallery.tsx
A	src/components/layout/SiteFooter.tsx
A	src/components/layout/SiteHeader.tsx
A	src/components/publications/PublicationEntry.tsx
A	src/components/research/ProjectTeaser.tsx
A	src/components/research/ResearchFramework.tsx
A	src/components/research/ResearchOrbit.tsx
A	src/components/research/StatusLabel.tsx
A	src/components/shared/CopyButton.tsx
A	src/components/shared/HeroArt.tsx
A	src/components/shared/JsonLd.tsx
A	src/components/shared/Monogram.tsx
A	src/components/shared/PageHeader.tsx
A	src/components/shared/Picture.tsx
A	src/components/shared/SectionHeading.tsx
```

## src/content

```
A	src/content/awards.ts
A	src/content/contact.ts
A	src/content/education.ts
A	src/content/experience.ts
A	src/content/framework.ts
A	src/content/generated/images.json
A	src/content/highlights.ts
A	src/content/index.ts
A	src/content/photography.ts
A	src/content/profile.ts
A	src/content/publications.ts
A	src/content/research.ts
A	src/content/skills.ts
```

## src/lib

```
A	src/lib/citations.ts
A	src/lib/content-validation.ts
A	src/lib/metadata.ts
A	src/lib/navigation.ts
A	src/lib/rich.tsx
A	src/lib/site.ts
```

## scripts

```
A	scripts/generate-citations/run.ts
A	scripts/generate-cv/run.ts
A	scripts/generate-og/run.ts
A	scripts/headers/headers.mjs
A	scripts/headers/run.mjs
A	scripts/optimize-images/assets.mjs
A	scripts/optimize-images/run.mjs
A	scripts/privacy-check/run.mjs
A	scripts/privacy-check/scan.d.mts
A	scripts/privacy-check/scan.mjs
A	scripts/qa/README.md
A	scripts/qa/bench.mjs
A	scripts/qa/bench2.mjs
A	scripts/qa/capture.mjs
A	scripts/qa/func-s01.mjs
A	scripts/qa/func.mjs
A	scripts/qa/gsite.mjs
A	scripts/qa/interact.mjs
A	scripts/qa/issues.json
A	scripts/qa/issues.py
A	scripts/qa/probe.mjs
A	scripts/qa/probe2.mjs
A	scripts/qa/shots.mjs
A	scripts/render-hero/export.mjs
A	scripts/render-hero/post.py
A	scripts/render-hero/pt.c
A	scripts/render-hero/render-all.sh
A	scripts/render-hero/scene.py
A	scripts/serve/static-server.mjs
A	scripts/validate-content/run.ts
```

## tests

```
A	tests/e2e/interactions.spec.ts
A	tests/e2e/links.spec.ts
A	tests/e2e/privacy.spec.ts
A	tests/e2e/responsive.spec.ts
A	tests/e2e/routes.spec.ts
A	tests/routes.ts
A	tests/unit/citations.test.ts
A	tests/unit/content.test.ts
```

## docs

```
A	docs/content-management.md
A	docs/deployment.md
A	docs/design-system.md
A	docs/qa-report.md
A	docs/qa/lighthouse/home-mobile.json
A	docs/qa/lighthouse/summary.json
A	docs/screenshots/desktop/404.webp
A	docs/screenshots/desktop/about.webp
A	docs/screenshots/desktop/contact.webp
A	docs/screenshots/desktop/cv.webp
A	docs/screenshots/desktop/education.webp
A	docs/screenshots/desktop/experience.webp
A	docs/screenshots/desktop/home.webp
A	docs/screenshots/desktop/photography.webp
A	docs/screenshots/desktop/publications.webp
A	docs/screenshots/desktop/recognition.webp
A	docs/screenshots/desktop/research--climbing-perch-gonad-transcriptomics.webp
A	docs/screenshots/desktop/research--covid-19-black-bengal-goat-farmers.webp
A	docs/screenshots/desktop/research--goat-reproductive-biotechnology.webp
A	docs/screenshots/desktop/research--poultry-liver-transcriptome-heat-stress.webp
A	docs/screenshots/desktop/research--whey-drinks-dairy-by-products.webp
A	docs/screenshots/desktop/research.webp
A	docs/screenshots/desktop/state--gallery-lightbox.webp
A	docs/screenshots/mobile/404.webp
A	docs/screenshots/mobile/about.webp
A	docs/screenshots/mobile/contact.webp
A	docs/screenshots/mobile/cv.webp
A	docs/screenshots/mobile/education.webp
A	docs/screenshots/mobile/experience.webp
A	docs/screenshots/mobile/home.webp
A	docs/screenshots/mobile/photography.webp
A	docs/screenshots/mobile/publications.webp
A	docs/screenshots/mobile/recognition.webp
A	docs/screenshots/mobile/research--climbing-perch-gonad-transcriptomics.webp
A	docs/screenshots/mobile/research--covid-19-black-bengal-goat-farmers.webp
A	docs/screenshots/mobile/research--goat-reproductive-biotechnology.webp
A	docs/screenshots/mobile/research--poultry-liver-transcriptome-heat-stress.webp
A	docs/screenshots/mobile/research--whey-drinks-dairy-by-products.webp
A	docs/screenshots/mobile/research.webp
A	docs/screenshots/mobile/state--gallery-lightbox.webp
A	docs/screenshots/mobile/state--mobile-navigation.webp
```

## public

```
A	public/_headers
A	public/citations/sharker2022covid.bib
A	public/citations/sharker2022covid.ris
A	public/documents/jahid-hasan-academic-cv.pdf
D	public/file.svg
D	public/globe.svg
D	public/next.svg
A	public/og/og-default.png
D	public/vercel.svg
D	public/window.svg
(+ 153 files under public/images)
```

## root

```
M	.gitignore
D	AGENTS.md
A	PROJECT-STATUS.md
M	README.md
M	eslint.config.mjs
M	next.config.ts
M	package-lock.json
M	package.json
A	playwright.config.ts
A	vercel.json
A	vitest.config.ts
```

