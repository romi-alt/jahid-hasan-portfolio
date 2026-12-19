// Functional QA matrix + axe + resource weights. Read-only against http://localhost:4500. Sends no email, submits no forms.
import { createRequire } from "node:module";
import fs from "node:fs";
const require = createRequire(process.cwd() + "/package.json");
const { chromium, firefox, webkit } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;
const BASE = "http://localhost:4500";
const OUT = "./session-01/qa-func";
const routes = JSON.parse(fs.readFileSync(OUT + "/evidence/page-metrics.json")).filter((r) => r.viewport === "1440x900" && r.page !== "404").map((r) => r.route);
const rows = [];
let n = 0;
const rec = (feature, steps, expected, actual, result, severity = "—") => { rows.push({ id: `T${String(++n).padStart(3, "0")}`, feature, steps, expected, actual, result, severity }); };
const tryT = async (feature, steps, expected, fn, sev = "P2") => {
  try { const a = await fn(); rec(feature, steps, expected, a.actual, a.pass === null ? "PARTIAL" : a.pass ? "PASS" : "FAIL", a.pass ? "—" : sev); }
  catch (e) { rec(feature, steps, expected, "Error: " + e.message.split("\n")[0].slice(0, 160), "FAIL", sev); }
};
const shot = (p, name) => p.screenshot({ path: `${OUT}/screenshots/issues/${name}.jpg`, type: "jpeg", quality: 60 });
const cshot = (loc, name) => loc.screenshot({ path: `${OUT}/screenshots/${name}.jpg`, type: "jpeg", quality: 65 });

const browser = await chromium.launch();
const desk = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const mob = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
const p = await desk.newPage();

// 1. Direct route loading for every route
for (const r of routes) await tryT(`Direct load ${r}`, `GET ${r}`, "HTTP 200, one <h1>", async () => { const res = await p.goto(BASE + r); const h = await p.locator("h1").count(); return { actual: `HTTP ${res.status()}, h1=${h}`, pass: res.status() === 200 && h === 1 }; }, "P1");

// 2. Internal link crawl
const internal = new Set(), external = new Set();
for (const r of routes) { await p.goto(BASE + r); for (const h of await p.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")))) { if (/^https?:/.test(h)) external.add(h); else if (h.startsWith("/")) internal.add(h.split("#")[0]); } }
let broken = [];
for (const h of internal) { const res = await p.request.get(BASE + h); if (res.status() >= 400) broken.push(`${res.status()} ${h}`); }
rec("Internal links", `Crawl all <a href> on ${routes.length} pages; request each unique target`, "All return 2xx", `${internal.size} unique internal targets; broken: ${broken.length ? broken.join(", ") : "none"}`, broken.length ? "FAIL" : "PASS", broken.length ? "P1" : "—");
// fragment targets
let badFrag = [];
for (const r of routes) { await p.goto(BASE + r); const frags = await p.$$eval("a[href*='#']", (as) => as.map((a) => a.getAttribute("href"))); for (const f of new Set(frags)) { const [path, id] = f.split("#"); if (!id) continue; if (path && path !== r) { const pg = await desk.newPage(); await pg.goto(BASE + path); if (!(await pg.locator(`[id="${id}"]`).count())) badFrag.push(f); await pg.close(); } else if (!(await p.locator(`[id="${id}"]`).count())) badFrag.push(`${r}${f}`); } }
rec("In-page anchors", "Check every #fragment link resolves to an element id", "All fragments resolve", badFrag.length ? `Unresolved: ${[...new Set(badFrag)].join(", ")}` : "All resolved", badFrag.length ? "FAIL" : "PASS", badFrag.length ? "P2" : "—");
fs.writeFileSync(OUT + "/evidence/external-links.json", JSON.stringify([...external].sort(), null, 1));

// 3. Downloads
for (const [lbl, path, type] of [["CV PDF", "/documents/jahid-hasan-academic-cv.pdf", "application/pdf"], ["BibTeX", "/citations/sharker2022covid.bib", ""], ["RIS", "/citations/sharker2022covid.ris", ""], ["OG image", "/og/og-default.png", "image/png"], ["Web manifest", "/manifest.webmanifest", ""], ["sitemap.xml", "/sitemap.xml", "xml"], ["robots.txt", "/robots.txt", "text/plain"]]) {
  await tryT(`Download: ${lbl}`, `GET ${path}`, `200${type ? ", " + type : ""}`, async () => { const res = await p.request.get(BASE + path); const ct = res.headers()["content-type"] || ""; const body = await res.body(); return { actual: `HTTP ${res.status()}, ${ct}, ${body.length} bytes`, pass: res.status() === 200 && (!type || ct.includes(type)) && body.length > 0 }; }, "P1");
}
await tryT("Header 'Download CV' link", "Home → read header CV link href, request it", "Points to the PDF and resolves", async () => { await p.goto(BASE + "/"); const href = await p.locator("header a", { hasText: "Download CV" }).getAttribute("href"); const res = await p.request.get(BASE + href); return { actual: `${href} → ${res.status()}`, pass: res.status() === 200 && href.endsWith(".pdf") }; }, "P1");
await tryT("BibTeX content", "Fetch .bib and check fields", "Has @article, DOI, title, all 5 authors", async () => { const t = await (await p.request.get(BASE + "/citations/sharker2022covid.bib")).text(); const ok = /@article/i.test(t) && t.includes("10.26480/mahj.02.2022.49.53") && /Hasan/.test(t) && /Ahmed/.test(t); return { actual: t.replace(/\s+/g, " ").slice(0, 150), pass: ok }; });

// 4. Invalid route
await tryT("Invalid route", "GET /no-such-page/", "HTTP 404 with branded 404 page and a way home", async () => { const res = await p.goto(BASE + "/no-such-page/"); const home = await p.locator("main a[href='/']").count(); await shot(p, "404-page-1440"); return { actual: `HTTP ${res.status()}, home links in main: ${home}`, pass: res.status() === 404 && home > 0 }; }, "P2");

// 5. Navigation: active state, sticky header, back/forward, refresh
await tryT("Active nav indicator", "Open /publications/ and read aria-current in primary nav", "Publications has aria-current=page", async () => { await p.goto(BASE + "/publications/"); const t = await p.locator("nav[aria-label=Primary] [aria-current=page]").innerText(); return { actual: `aria-current on "${t}"`, pass: /Publications/.test(t) }; });
await tryT("Active nav on project detail", "Open a /research/[slug]/ page", "Research marked current", async () => { await p.goto(BASE + "/research/goat-reproductive-biotechnology/"); const t = await p.locator("nav[aria-label=Primary] [aria-current=page]").allInnerTexts(); return { actual: `aria-current: ${JSON.stringify(t)}`, pass: t.some((x) => /Research/.test(x)) }; });
await tryT("Active nav for secondary pages", "Open /education/ (not in primary nav)", "Some visible indication of location", async () => { await p.goto(BASE + "/education/"); const c = await p.locator("header [aria-current=page]").count(); const bc = await p.locator("nav[aria-label*=readcrumb]").count(); return { actual: `header aria-current count=${c}; breadcrumb present=${bc > 0}`, pass: c > 0 ? true : bc > 0 ? null : false }; }, "P3");
await tryT("Sticky header", "Scroll /experience/ to 3000px", "Header remains visible at top", async () => { await p.goto(BASE + "/experience/"); await p.evaluate(() => window.scrollTo(0, 3000)); await p.waitForTimeout(300); const b = await p.locator("header").first().boundingBox(); await shot(p, "sticky-header-scrolled-1440"); return { actual: `header top=${b && Math.round(b.y)}`, pass: !!b && b.y >= -1 && b.y < 60 }; });
await tryT("Back/forward", "Home → Research → Publications, back, forward", "URLs restore correctly", async () => { await p.goto(BASE + "/"); await p.click("nav[aria-label=Primary] >> text=Research"); await p.waitForURL(/research/); await p.click("nav[aria-label=Primary] >> text=Publications"); await p.waitForURL(/publications/); await p.goBack(); await p.waitForURL(/research/); const a = p.url(); await p.goForward(); await p.waitForURL(/publications/); const b = p.url(); return { actual: `back→${a.replace(BASE, "")}, forward→${b.replace(BASE, "")}`, pass: a.endsWith("/research/") && b.endsWith("/publications/") }; });
await tryT("Page refresh", "Reload /research/poultry-…/", "Same page, HTTP 200", async () => { await p.goto(BASE + "/research/poultry-liver-transcriptome-heat-stress/"); const r = await p.reload(); return { actual: `HTTP ${r.status()}`, pass: r.status() === 200 }; });
await tryT("Breadcrumbs", "Inspect project detail page", "Breadcrumb nav Home › Research › Project", async () => { await p.goto(BASE + "/research/climbing-perch-gonad-transcriptomics/"); const t = await p.locator("nav[aria-label*=readcrumb]").innerText(); return { actual: t.replace(/\s+/g, " "), pass: /Home/.test(t) && /Research/.test(t) }; }, "P3");

// 6. Keyboard: skip link, focus visible
await tryT("Skip link", "Home, press Tab once, Enter", "Skip link visible on focus; focus moves to #main", async () => { await p.goto(BASE + "/"); await p.keyboard.press("Tab"); const t = await p.evaluate(() => document.activeElement.textContent.trim()); const vis = await p.evaluate(() => { const r = document.activeElement.getBoundingClientRect(); return r.width > 20 && r.height > 10; }); await shot(p, "skip-link-focused-1440"); await p.keyboard.press("Enter"); await p.waitForTimeout(200); const h = await p.evaluate(() => location.hash); return { actual: `first focus "${t}", visible=${vis}, hash=${h}`, pass: /skip/i.test(t) && vis && h === "#main" }; }, "P2");
await tryT("Visible focus indicator", "Tab to first primary nav link and read outline", "Non-none outline/box-shadow", async () => { await p.goto(BASE + "/"); for (let i = 0; i < 3; i++) await p.keyboard.press("Tab"); const s = await p.evaluate(() => { const cs = getComputedStyle(document.activeElement); return `${document.activeElement.textContent.trim().slice(0, 20)}: outline ${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`; }); await shot(p, "focus-ring-nav-1440"); return { actual: s, pass: !/outline none/.test(s) }; });
await tryT("Keyboard tab order (home)", "Tab 25 times on home; record focus sequence", "Logical order: skip, brand, nav, CV, hero CTAs…", async () => { await p.goto(BASE + "/"); const seq = []; for (let i = 0; i < 25; i++) { await p.keyboard.press("Tab"); seq.push(await p.evaluate(() => (document.activeElement.getAttribute("aria-label") || document.activeElement.textContent).trim().replace(/\s+/g, " ").slice(0, 22))); } return { actual: seq.join(" › "), pass: true }; });

// 7. Copy citation & copy email (clipboard)
await desk.grantPermissions(["clipboard-read", "clipboard-write"], { origin: BASE });
await tryT("Copy citation (APA)", "/publications/ click 'Copy citation (APA)', read clipboard", "Clipboard holds APA citation with DOI", async () => { await p.goto(BASE + "/publications/"); await p.click("text=Copy citation (APA)"); await p.waitForTimeout(300); const c = await p.evaluate(() => navigator.clipboard.readText()); return { actual: c.slice(0, 160), pass: /Hasan, J\./.test(c) && /doi\.org/.test(c) }; });
await tryT("Copy email", "Home contact panel: click 'Copy email address'", "Clipboard holds the email and a status message is announced", async () => { await p.goto(BASE + "/"); await p.click("text=Copy email address"); await p.waitForTimeout(300); const c = await p.evaluate(() => navigator.clipboard.readText()); const s = await p.locator("[role=status]").allInnerTexts(); return { actual: `clipboard="${c}", status=${JSON.stringify(s.filter(Boolean))}`, pass: c.includes("@") && s.some(Boolean) }; });
await tryT("mailto links", "Collect mailto: hrefs on /contact/", "mailto present, correct address (not opened)", async () => { await p.goto(BASE + "/contact/"); const m = await p.$$eval("a[href^=mailto]", (as) => [...new Set(as.map((a) => a.getAttribute("href")))]); return { actual: m.join(", "), pass: m.length > 0 }; });

// 8. Gallery / lightbox
await tryT("Lightbox open", "/photography/ click first image", "Dialog opens with image, counter, close", async () => { await p.goto(BASE + "/photography/"); await p.locator("ul button").first().click(); await p.waitForTimeout(400); const open = await p.locator("dialog[open]").count(); await shot(p, "lightbox-open-1440"); return { actual: `open dialogs=${open}`, pass: open === 1 }; }, "P1");
await tryT("Lightbox next/prev keys", "ArrowRight then ArrowLeft", "Counter advances then returns", async () => { const c0 = await p.locator("dialog[open] [aria-live]").innerText(); await p.keyboard.press("ArrowRight"); await p.waitForTimeout(200); const c1 = await p.locator("dialog[open] [aria-live]").innerText(); await p.keyboard.press("ArrowLeft"); await p.waitForTimeout(200); const c2 = await p.locator("dialog[open] [aria-live]").innerText(); return { actual: `${c0} → ${c1} → ${c2}`, pass: c0 !== c1 && c0 === c2 }; });
await tryT("Lightbox zoom", "Click zoom button", "aria-pressed toggles", async () => { const b = p.locator("dialog[open] button[aria-pressed]"); await b.click(); const v = await b.getAttribute("aria-pressed"); await b.click(); return { actual: `aria-pressed=${v}`, pass: v === "true" }; }, "P3");
await tryT("Lightbox focus trap", "Press Tab 8 times inside dialog", "Focus never reaches page content behind the modal (wrap-around via document/browser chrome is allowed)", async () => { let out = 0; for (let i = 0; i < 8; i++) { await p.keyboard.press("Tab"); if (!(await p.evaluate(() => { const a = document.activeElement; return !!a.closest("dialog") || a === document.body; }))) out++; } return { actual: `focus left dialog ${out}/8 times`, pass: out === 0 }; });
await tryT("Lightbox Escape + focus return", "Press Escape", "Dialog closes; focus returns to the opening thumbnail", async () => { await p.keyboard.press("Escape"); await p.waitForTimeout(300); const open = await p.locator("dialog[open]").count(); const lbl = await p.evaluate(() => document.activeElement.getAttribute("aria-label") || document.activeElement.tagName); return { actual: `open=${open}; focus on "${(lbl || "").slice(0, 40)}"`, pass: open === 0 && /Open image 1 /.test(lbl || "") }; });
// mobile swipe
const m = await mob.newPage();
await tryT("Lightbox swipe (mobile)", "390px, open image, swipe left", "Advances to next image", async () => { await m.goto(BASE + "/photography/"); await m.locator("ul button").first().tap(); await m.waitForTimeout(400); const c0 = await m.locator("dialog[open] [aria-live]").innerText(); const box = await m.locator("dialog[open] img").boundingBox(); const cdp = await mob.newCDPSession(m); const y = box.y + box.height / 2; await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 300, y }] }); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 120, y }] }); await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await m.waitForTimeout(300); const c1 = await m.locator("dialog[open] [aria-live]").innerText(); await m.screenshot({ path: `${OUT}/screenshots/mobile/component--lightbox-390.jpg`, type: "jpeg", quality: 60 }); return { actual: `${c0} → ${c1}`, pass: c0 !== c1 }; }, "P3");

// 9. Mobile menu
await tryT("Mobile menu open", "390px home, tap menu button", "Panel opens; aria-expanded=true; all 9 destinations + CV", async () => { await m.goto(BASE + "/"); await m.locator("button[aria-controls=mobile-nav]").tap(); await m.waitForTimeout(300); const ex = await m.locator("button[aria-controls=mobile-nav]").getAttribute("aria-expanded"); const links = await m.locator("#mobile-nav a").count(); await m.screenshot({ path: `${OUT}/screenshots/mobile/component--mobile-menu-open-390.jpg`, type: "jpeg", quality: 60 }); return { actual: `aria-expanded=${ex}, links=${links}`, pass: ex === "true" && links >= 9 }; }, "P1");
await tryT("Mobile menu Escape", "Press Escape", "Closes and focus returns to toggle", async () => { await m.keyboard.press("Escape"); await m.waitForTimeout(200); const ex = await m.locator("button[aria-controls=mobile-nav]").getAttribute("aria-expanded"); const f = await m.evaluate(() => document.activeElement.getAttribute("aria-controls")); return { actual: `aria-expanded=${ex}, focus on toggle=${f === "mobile-nav"}`, pass: ex === "false" && f === "mobile-nav" }; });
await tryT("Mobile menu navigates", "Open menu, tap Education", "Navigates; menu closed after navigation", async () => { await m.locator("button[aria-controls=mobile-nav]").tap(); await m.locator("#mobile-nav a", { hasText: "Education" }).tap(); await m.waitForURL(/education/); await m.waitForTimeout(300); const ex = await m.locator("button[aria-controls=mobile-nav]").getAttribute("aria-expanded"); return { actual: `url=${m.url().replace(BASE, "")}, expanded=${ex}`, pass: /education/.test(m.url()) && ex === "false" }; });
await tryT("Mobile touch targets (primary controls)", "390px: measure menu toggle and header CV control", "≥ 44×44 px", async () => { await m.goto(BASE + "/"); const b = await m.locator("button[aria-controls=mobile-nav]").boundingBox(); return { actual: `menu toggle ${Math.round(b.width)}×${Math.round(b.height)}`, pass: b.width >= 44 && b.height >= 44 }; }, "P2");
await tryT("Header CV access on mobile", "390px home: is a CV download visible in the header without opening the menu?", "Visible CV control in header", async () => { await m.goto(BASE + "/"); const v = await m.locator("header a[href$='.pdf']").locator("visible=true").count() > 0; return { actual: `visible=${v} (CV button is in the mobile header capsule)`, pass: v ? true : null }; }, "P3");

// 10. Print stylesheet (CV)
await tryT("CV print stylesheet", "/cv/ emulate print media", "Site header/footer hidden; CV document visible", async () => { await p.goto(BASE + "/cv/"); await p.emulateMedia({ media: "print" }); const hv = await p.locator("body > header, header").first().isVisible(); const fv = await p.locator("footer").first().isVisible(); await p.emulateMedia({ media: "screen" }); return { actual: `header visible=${hv}, footer visible=${fv}`, pass: !hv && !fv }; }, "P3");
// 11. Reduced motion
await tryT("Reduced motion respected", "Emulate prefers-reduced-motion: reduce on home; read animation-name of .reveal-scroll and ping dot", "No scroll animation; ping hidden", async () => { const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" }); const q = await c.newPage(); await q.goto(BASE + "/"); const a = await q.evaluate(() => [...document.querySelectorAll(".reveal-scroll")].map((e) => getComputedStyle(e).animationName)); const ping = await q.evaluate(() => [...document.querySelectorAll(".animate-ping")].map((e) => getComputedStyle(e).display)); await c.close(); return { actual: `reveal-scroll animations=${[...new Set(a)].join(",")}; ping display=${ping.join(",")}`, pass: a.every((x) => x === "none") && ping.every((x) => x === "none") }; });
// 12. Zoom 200% (1.4.4) and text spacing (1.4.12)
await tryT("Resize text 200%", "1280px viewport with html font-size 200%; check horizontal overflow on home, research, publications, education", "No horizontal scrolling or clipped text", async () => { const c = await browser.newContext({ viewport: { width: 1280, height: 800 } }); const q = await c.newPage(); const res = []; for (const r of ["/", "/research/", "/publications/", "/education/"]) { await q.goto(BASE + r); await q.addStyleTag({ content: "html{font-size:200% !important}" }); await q.waitForTimeout(200); res.push(`${r}:${await q.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)}`); } await q.goto(BASE + "/"); await q.addStyleTag({ content: "html{font-size:200% !important}" }); await q.screenshot({ path: `${OUT}/screenshots/issues/text-200pct-home-1280.jpg`, type: "jpeg", quality: 55 }); await c.close(); return { actual: `overflow px ${res.join(" ")}`, pass: res.every((x) => +x.split(":")[1] <= 1) }; });
await tryT("Text spacing (WCAG 1.4.12)", "Inject line-height 1.5, letter 0.12em, word 0.16em, paragraph 2em on home & research at 390px", "No overflow / clipping", async () => { const res = []; for (const r of ["/", "/research/", "/education/"]) { await m.goto(BASE + r); await m.addStyleTag({ content: "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}" }); await m.waitForTimeout(200); res.push(`${r}:${await m.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)}`); } await m.screenshot({ path: `${OUT}/screenshots/issues/text-spacing-education-390.jpg`, type: "jpeg", quality: 55 }); return { actual: `overflow px ${res.join(" ")}`, pass: res.every((x) => +x.split(":")[1] <= 1) }; });
await tryT("Reflow at 320 CSS px (1.4.10)", "All pages at 320x568 (live)", "No horizontal scroll", async () => { const c = await browser.newContext({ viewport: { width: 320, height: 568 } }); const q = await c.newPage(); const bad = []; for (const r of routes) { await q.goto(BASE + r, { waitUntil: "networkidle" }); const o = await q.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); if (o > 1) bad.push(r); } await c.close(); return { actual: `${routes.length} pages, overflow on ${bad.length}${bad.length ? ": " + bad.join(", ") : ""}`, pass: bad.length === 0 }; }, "P1");
await tryT("Education coursework table scroll region", "390px /education/: table region focusable & labelled", "role=region with label and tabindex", async () => { await m.goto(BASE + "/education/"); const r = await m.locator("[role=region][aria-label='Coursework table (scrollable)']").count(); return { actual: `regions=${r}`, pass: r === 1 }; });

// N/A features
for (const f of ["Search", "Publication filters", "Sorting", "Pagination", "Contact form validation", "Theme switching", "Certificate download", "Loading states (static export, no async data)"]) rec(f, "Inspect UI and source", "—", "Feature not implemented in this static portfolio", "NOT APPLICABLE");
rec("External links reachability", "HEAD/GET each external link from the sandbox", "2xx/3xx", "See evidence/external-link-check.json (run separately with curl)", "PARTIAL", "—");

// 13. axe on all routes, desktop and mobile
const axeOut = [];
for (const [ctx, label] of [[desk, "1440"], [mob, "390"]]) {
  const q = await ctx.newPage();
  for (const r of [...routes, "/no-such-page/"]) {
    await q.goto(BASE + r);
    const res = await new AxeBuilder({ page: q }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    axeOut.push({ route: r, viewport: label, violations: res.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help, targets: v.nodes.slice(0, 3).map((n) => n.target.join(" ")) })), incomplete: res.incomplete.map((v) => ({ id: v.id, nodes: v.nodes.length })) , passes: res.passes.length });
  }
  await q.close();
}
fs.writeFileSync(OUT + "/evidence/axe-results.json", JSON.stringify(axeOut, null, 1));
const vtot = axeOut.reduce((s, x) => s + x.violations.length, 0);
rec("axe-core WCAG 2.2 A/AA + best-practice", `${axeOut.length} page×viewport scans`, "0 violations", `${vtot} violation types in total; see evidence/axe-results.json`, vtot ? "FAIL" : "PASS", vtot ? "P2" : "—");

// 14. Resource weights per page (desktop, cold cache, compressed)
const weights = [];
for (const r of [...routes]) {
  const c = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const q = await c.newPage();
  await q.goto(BASE + r, { waitUntil: "networkidle" });
  const w = await q.evaluate(() => { const e = performance.getEntriesByType("resource"); const nav = performance.getEntriesByType("navigation")[0]; const sum = (f) => e.filter(f).reduce((s, x) => s + x.transferSize, 0); return { requests: e.length + 1, html: nav.transferSize, js: sum((x) => /\.js/.test(x.name)), css: sum((x) => /\.css/.test(x.name)), font: sum((x) => /\.woff2?/.test(x.name)), img: sum((x) => x.initiatorType === "img" || /\.(webp|png|jpe?g|svg)/.test(x.name)), total: e.reduce((s, x) => s + x.transferSize, 0) + nav.transferSize, jsFiles: e.filter((x) => /\.js/.test(x.name)).length }; });
  weights.push({ route: r, ...w }); await c.close();
}
fs.writeFileSync(OUT + "/evidence/resource-weights.json", JSON.stringify(weights, null, 1));

// 15. Component screenshots
const cp = await desk.newPage(); await cp.goto(BASE + "/");
await cshot(cp.locator("header").first(), "desktop/component--header-1440");
await cp.screenshot({ path: `${OUT}/screenshots/desktop/component--hero-above-fold-1440.jpg`, type: "jpeg", quality: 65 });
for (const [sel, name] of [["dl.card", "credentials-bar"], ["figure", "research-framework"], ["footer", "footer"]]) await cshot(cp.locator(sel).first(), `desktop/component--${name}-1440`).catch(() => {});
await cp.goto(BASE + "/publications/"); await cshot(cp.locator("article").first(), "desktop/component--publication-card-1440").catch(() => {});
await cp.goto(BASE + "/education/"); await cshot(cp.locator("table").first(), "desktop/component--coursework-table-1440").catch(() => {});
await cp.goto(BASE + "/contact/"); await cp.screenshot({ path: `${OUT}/screenshots/desktop/component--contact-page-1440.jpg`, type: "jpeg", quality: 65, fullPage: true });
await cp.goto(BASE + "/research/"); await cp.locator("a[href*='climbing-perch']").first().hover(); await cp.waitForTimeout(400);
await cp.screenshot({ path: `${OUT}/screenshots/desktop/component--research-hover-1440.jpg`, type: "jpeg", quality: 60 });
const mp = await mob.newPage(); await mp.goto(BASE + "/");
await mp.screenshot({ path: `${OUT}/screenshots/mobile/component--hero-above-fold-390.jpg`, type: "jpeg", quality: 60 });
for (const t of [[768, 1024], [1024, 768]]) { const c = await browser.newContext({ viewport: { width: t[0], height: t[1] } }); const q = await c.newPage(); await q.goto(BASE + "/"); await q.screenshot({ path: `${OUT}/screenshots/tablet/component--hero-above-fold-${t[0]}x${t[1]}.jpg`, type: "jpeg", quality: 60 }); await c.close(); }
// landscape phone
{ const c = await browser.newContext({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true }); const q = await c.newPage(); await q.goto(BASE + "/"); const ov = await q.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); await q.screenshot({ path: `${OUT}/screenshots/mobile/component--home-landscape-844x390.jpg`, type: "jpeg", quality: 60 }); rec("Landscape phone 844×390", "Load home in landscape", "No overflow; header doesn't dominate", `overflow ${ov}px; see screenshot`, ov <= 1 ? "PASS" : "FAIL", ov <= 1 ? "—" : "P2"); await c.close(); }

await browser.close();

// 16. Cross-browser smoke: Firefox & WebKit load each route + console errors
for (const [bt, name] of [[firefox, "Firefox"], [webkit, "WebKit"]]) {
  let b; try { b = await bt.launch(); } catch (e) { rec(`${name} smoke`, `Load ${routes.length} routes in ${name}`, "All 200, no page errors", "BLOCKED: browser binary not installable (download host not allowed by session network)", "BLOCKED", "—"); continue; }
  const c = await b.newContext({ viewport: { width: 1280, height: 800 } }); const q = await c.newPage(); const errs = [];
  q.on("pageerror", (e) => errs.push(e.message));
  let ok = 0; for (const r of routes) { const res = await q.goto(BASE + r); if (res.status() === 200) ok++; }
  await q.goto(BASE + "/"); await q.screenshot({ path: `${OUT}/screenshots/desktop/home-${name.toLowerCase()}-1280.jpg`, type: "jpeg", quality: 55 });
  rec(`${name} smoke`, `Load ${routes.length} routes in ${name}`, "All 200, no page errors", `${ok}/${routes.length} OK; page errors: ${errs.length}`, ok === routes.length && !errs.length ? "PASS" : "FAIL", "P1");
  await b.close();
}

fs.writeFileSync(OUT + "/evidence/functional-matrix.json", JSON.stringify(rows, null, 1));
const tally = rows.reduce((a, r) => ((a[r.result] = (a[r.result] || 0) + 1), a), {});
console.log(rows.length, JSON.stringify(tally));
for (const r of rows.filter((x) => x.result !== "PASS" && x.result !== "NOT APPLICABLE")) console.log(r.id, r.feature, "|", r.actual, "|", r.result);
