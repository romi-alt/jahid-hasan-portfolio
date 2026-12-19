/**
 * Generates public/og/og-default.png (1200×630) — the social-sharing card — from the built site's own
 * fonts and design tokens, so it never drifts from the visual identity.
 * Usage: npm run build && npm run og   (then rebuild so the PNG is copied into out/)
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { profile } from "../../src/content/profile";

const OUT = path.join(process.cwd(), "out");
const TARGET = path.join(process.cwd(), "public/og/og-default.png");
const types: Record<string, string> = {
  ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".webp": "image/webp", ".avif": "image/avif",
};
if (!fs.existsSync(path.join(OUT, "index.html"))) {
  console.error("Run `npm run build` first.");
  process.exit(1);
}
const server = http.createServer((req, res) => {
  let p = decodeURIComponent((req.url ?? "/").split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(OUT, path.normalize(p));
  if (!file.startsWith(OUT) || !fs.existsSync(file)) { res.statusCode = 404; res.end(); return; }
  res.setHeader("Content-Type", types[path.extname(file)] ?? "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

server.listen(0, async () => {
  const port = (server.address() as { port: number }).port;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  // Load a built page so the site's stylesheet and self-hosted fonts are present, then swap in the card.
  await page.goto(`http://localhost:${port}/404.html`, { waitUntil: "networkidle" });
  const html = `
  <div style="position:fixed;inset:0;background:#071a10;color:#fff;font-family:var(--font-sans)">
    <img src="/images/hero/hero-desktop-1280.webp" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:70% 50%">
    <div style="position:absolute;inset:0;background:linear-gradient(90deg,#071a10 0%,rgba(7,26,16,.92) 38%,rgba(7,26,16,.2) 70%,rgba(7,26,16,0) 100%)"></div>
    <div style="position:absolute;left:80px;top:72px;bottom:64px;width:640px;display:flex;flex-direction:column;justify-content:space-between">
      <div style="display:flex;align-items:center;gap:14px;font-size:18px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#cdee7e"><span style="width:10px;height:10px;border-radius:50%;background:#cdee7e"></span>${esc(profile.identity)}</div>
      <div>
        <div style="font-size:96px;line-height:1;font-weight:500;letter-spacing:-.035em">${esc(profile.name)}</div>
        <div style="margin-top:30px;font-size:30px;line-height:1.3;font-weight:300;color:#e3ece5;letter-spacing:-.01em">${esc(profile.heroStatement)}</div>
      </div>
      <div style="font-size:19px;color:#a8bcae">${esc(profile.designation)} · ${esc(profile.affiliation)}</div>
    </div>
  </div>`;
  await page.evaluate((h) => { document.body.innerHTML = h; }, html);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => (i.onload = r)))));
  });
  fs.mkdirSync(path.dirname(TARGET), { recursive: true });
  await page.screenshot({ path: TARGET, type: "png" });
  await browser.close();
  server.close();
  console.log(`OG image written to ${path.relative(process.cwd(), TARGET)}`);
});
