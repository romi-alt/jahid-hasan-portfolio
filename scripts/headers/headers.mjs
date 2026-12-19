/**
 * Single source of truth for HTTP response headers. A static export cannot set headers itself, so
 * `npm run headers` writes host configs from this list (vercel.json, public/_headers for Netlify / Cloudflare Pages);
 * docs/deployment.md shows the nginx / Apache equivalent. The local test server sends the same headers,
 * so the Playwright suite runs under this exact Content-Security-Policy.
 *
 * 'unsafe-inline' for scripts is required: Next.js static export inlines its bootstrap and the JSON-LD blocks, and
 * nonces need a server. There is no third-party script, font, analytics or embed, so everything else is 'self'.
 */
export const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

export const securityHeaders = {
  "Content-Security-Policy": CSP,
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=(), browsing-topics=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "X-Frame-Options": "DENY",
};

/** Long-lived caching only for content-hashed or versioned assets. */
export const cacheRules = [
  { source: "/_next/static/(.*)", glob: "/_next/static/*", value: "public, max-age=31536000, immutable" },
  { source: "/images/(.*)", glob: "/images/*", value: "public, max-age=2592000" },
];

/** For the local http:// test server: identical policy minus the HTTPS-only parts (upgrade directive, HSTS). */
export const localHeaders = Object.fromEntries(
  Object.entries(securityHeaders)
    .filter(([k]) => k !== "Strict-Transport-Security")
    .map(([k, v]) => [k, k === "Content-Security-Policy" ? v.replace("; upgrade-insecure-requests", "") : v]),
);
