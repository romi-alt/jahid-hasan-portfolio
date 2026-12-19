/**
 * Deployment configuration.
 * NEXT_PUBLIC_SITE_URL      e.g. https://jahidhasan.example  (no trailing slash). Leave unset for staging.
 * NEXT_PUBLIC_ALLOW_INDEXING "true" only on the confirmed production domain.
 * Without both, the build emits noindex robots, no canonical URLs and an empty sitemap.
 */
const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
export const SITE_URL: string | undefined = raw && /^https:\/\//.test(raw) ? raw : undefined;
export const ALLOW_INDEXING = Boolean(SITE_URL) && process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
export const absoluteUrl = (path: string) => (SITE_URL ? `${SITE_URL}${path}` : undefined);
export const CV_PDF_PATH = "/documents/jahid-hasan-academic-cv.pdf";
/** Stable JSON-LD identifier for the Person node, referenced by ProfilePage, articles and projects (audit AUD-028). */
export const PERSON_ID = SITE_URL ? `${SITE_URL}/#person` : "#person";
