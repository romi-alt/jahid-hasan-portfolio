# Jahid Hasan: academic portfolio

The static academic website for Jahid Hasan (MSc researcher, animal genomics and comparative transcriptomics, Suranaree University of Technology). It is built to support international PhD applications.

**Status:** complete and tested locally. **Not deployed.** See `PROJECT-STATUS.md`.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript (strict) · Tailwind CSS v4 · zod content schemas · Playwright + axe-core + Vitest. There is no runtime server, database, analytics or third-party script.

## Quick start

Requires Node.js 22+.

```bash
npm ci
```

```bash
npm run dev
```

Open http://localhost:3000. Development builds are noindex by default.

### Production build (staging: noindex)

```bash
NEXT_TELEMETRY_DISABLED=1 npm run build
```

```bash
npm run cv:pdf
```

```bash
npm start
```

`npm start` serves `out/` at http://localhost:3000 with the production security headers and compression.

### Tests

```bash
npx playwright install chromium firefox webkit
```

```bash
npm test
```

`npm test` runs the unit tests and then the end-to-end suite in Chromium, Firefox, WebKit, Pixel 7 and iPhone 14 emulation. Build first, because the suite tests `out/`.

```bash
npm run lint && npm run typecheck && npm run check:privacy
```

## Scripts

| Script | What it does |
|--------|--------------|
| `dev` | Development server |
| `build` | Static export to `out/`. `prebuild` validates content, writes citation files and writes host header configs. |
| `start` | Serve `out/` locally on port 3000 |
| `cv:pdf` | Print `/cv/` to `public/documents/jahid-hasan-academic-cv.pdf` (and `out/documents/`) |
| `og` | Regenerate the social-sharing card `public/og/og-default.png` |
| `images` | Optimise source images from `private-source/` into WebP in `public/images/` |
| `content:check` | Validate all content (also runs automatically on build) |
| `citations` | Generate BibTeX and RIS into `public/citations/` |
| `headers` | Generate `vercel.json` and `public/_headers` from `scripts/headers/headers.mjs` |
| `check:privacy` | Scan `out/` for private identifiers, raw originals and source maps |
| `test`, `test:unit`, `test:e2e` | Tests |
| `lint`, `typecheck` | Static checks |

## Layout

```
src/app/            routes: /, /about, /research, /research/[slug], /publications, /experience,
                    /education, /recognition, /photography, /cv, /contact, sitemap, robots, 404
src/content/        ALL site content as typed data: edit here (see docs/content-management.md)
src/components/     layout, shared UI, gallery, CV renderer
src/lib/            schemas, citations, metadata, site config
scripts/            content validation, citations, images, CV PDF, OG card, headers, privacy scan, static server
tests/              unit (Vitest) and e2e (Playwright)
docs/               design system, content management, deployment, QA report, screenshots
private-source/     PRIVATE originals and audit notes: git-ignored, never deployed, not in the clean ZIP
```

## Configuration

| Variable | Effect |
|----------|--------|
| `NEXT_PUBLIC_SITE_URL` | The https origin of the live site (canonical URLs, sitemap, absolute OG URLs) |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` for the production build only; otherwise every page is `noindex` |
| `NEXT_TELEMETRY_DISABLED` | `1` turns off Next.js telemetry |

## Documentation

- `docs/design-system.md`: colours, type, components, accessibility rules
- `docs/content-management.md`: how to update content, images, publications and the CV
- `docs/deployment.md`: hosting, environment variables, security headers (Vercel, Netlify, Cloudflare, nginx)
- `docs/qa-report.md`: test, accessibility and Lighthouse results

## Privacy

The site never shows the student ID, birth date, phone numbers, transcript or verification codes, parents' names or referees' details. `npm run check:privacy` and the Playwright privacy test enforce this on every build. Exact identifiers sit in `private-source/privacy-denylist.json`, which is never committed. Without it, the generic rules still run.
