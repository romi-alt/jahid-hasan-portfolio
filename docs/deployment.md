# Deployment

> **Nothing has been deployed.** Publishing, buying a domain or creating hosting accounts needs Jahid's explicit approval.

The site is a fully static export (`out/`). It runs on any static host, with no server, database or runtime.

## Environment variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | For production | The real https origin, for example `https://<chosen-domain>`. Enables canonical URLs, absolute OG URLs and the sitemap. Must start with `https://`. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | For production only | Set it to `true` to allow search engines. **Any other value, or leaving it unset, produces a staging build**: `noindex, nofollow` on every page, a `Disallow: /` robots.txt and an empty sitemap. |
| `NEXT_TELEMETRY_DISABLED` | Optional | Set it to `1` to turn off Next.js anonymous telemetry. |

## Build

```bash
npm ci
```

```bash
NEXT_PUBLIC_SITE_URL=https://<chosen-domain> NEXT_PUBLIC_ALLOW_INDEXING=true NEXT_TELEMETRY_DISABLED=1 npm run build
```

```bash
npm run cv:pdf
```

```bash
npm run check:privacy
```

Deploy the contents of `out/`. `npm run cv:pdf` writes the PDF into both `public/documents/` and `out/documents/`, so it ships with the build.

## Security headers

A static export can't set HTTP headers, so the host must. The policy is defined once in `scripts/headers/headers.mjs`, and `npm run headers` (part of `prebuild`) generates:

- `vercel.json`, for Vercel
- `public/_headers` (copied to `out/_headers`), for Netlify and Cloudflare Pages

Headers set: a Content-Security-Policy (everything `'self'`; inline scripts are allowed because static Next.js output needs them), HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `X-Frame-Options: DENY`, plus immutable caching for `/_next/static/`.

### nginx

```nginx
server {
  listen 443 ssl http2;
  server_name <chosen-domain>;
  root /var/www/jahid-hasan/out;
  gzip on; gzip_types text/css application/javascript application/json image/svg+xml application/xml;
  location / { try_files $uri $uri/index.html =404; }
  error_page 404 /404.html;
  location /_next/static/ { add_header Cache-Control "public, max-age=31536000, immutable" always; }
  add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests" always;
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
  add_header X-Content-Type-Options "nosniff" always;
  add_header Referrer-Policy "strict-origin-when-cross-origin" always;
  add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), interest-cohort=(), browsing-topics=()" always;
  add_header Cross-Origin-Opener-Policy "same-origin" always;
  add_header X-Frame-Options "DENY" always;
}
```

(nginx doesn't inherit `add_header` into a `location` that sets its own headers. If you add more headers inside the `/_next/static/` block, repeat the security headers there too.)

## Host notes

| Host | Settings |
|------|----------|
| Vercel | Framework "Other", build command `npm run build && npm run cv:pdf`, output `out`. Set the env vars for Production only, so Preview deployments stay noindex. |
| Netlify | Build `npm run build && npm run cv:pdf`, publish `out`. `_headers` is picked up automatically. |
| Cloudflare Pages | Same as Netlify. Set `NODE_VERSION=22`. |
| GitHub Pages | Works, but can't set headers. Not recommended unless a CDN sits in front. |

The CV PDF step needs Playwright's Chromium (`npx playwright install chromium`) in the build image. Alternatively, generate the PDF locally and commit `public/documents/jahid-hasan-academic-cv.pdf`.

## Never deploy

`private-source/` (original documents, the transcript, certificate originals, the denylist, audit notes). It is git-ignored and excluded from the clean ZIP. `npm run check:privacy` fails if any trace of it reaches `out/`.

## After go-live

1. Run `curl -I https://<domain>/` and confirm the headers.
2. Check `https://<domain>/robots.txt` and `/sitemap.xml`.
3. Test the link preview (the OG card) in any social debugger.
4. Optionally submit the sitemap in Google Search Console.
