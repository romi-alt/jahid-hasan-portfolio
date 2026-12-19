// usage: node interact.mjs <base> <outdir>  — pass-3 interaction checks (menu, orbit keyboard, galleries, zoom, reduced motion)
import { createRequire } from "node:module"; const require = createRequire(process.cwd() + "/package.json"); const { chromium } = require("playwright");
import fs from "node:fs";
const [base, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch(); const res = [];
const ok = (n, v, d = "") => { res.push({ check: n, pass: !!v, detail: d }); console.log(v ? "PASS" : "FAIL", n, d); };
// mobile menu
{ const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage(); await p.goto(base + "/", { waitUntil: "networkidle" });
  const t = p.getByRole("button", { name: "Open menu" }); await t.click(); await p.waitForTimeout(300);
  ok("mobile menu opens (nav Mobile visible)", await p.getByRole("navigation", { name: "Mobile" }).isVisible());
  ok("toggle aria-expanded=true", (await p.getByRole("button", { name: /menu/i }).first().getAttribute("aria-expanded")) === "true");
  await p.screenshot({ path: `${out}/menu-open.png` });
  await p.keyboard.press("Escape"); await p.waitForTimeout(300);
  ok("Escape closes mobile menu", !(await p.getByRole("navigation", { name: "Mobile" }).isVisible()));
  await p.getByRole("button", { name: "Open menu" }).click(); await p.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Research" }).click(); await p.waitForURL("**/research/");
  ok("menu link navigates and menu closes", !(await p.getByRole("navigation", { name: "Mobile" }).isVisible())); }
// orbit keyboard
{ const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); await p.goto(base + "/", { waitUntil: "networkidle" });
  const tabs = p.getByRole("tab"); const n = await tabs.count(); ok("orbit exposes 4 tabs", n === 4, `n=${n}`);
  await tabs.first().focus(); const before = await p.getByRole("tabpanel").innerText();
  await p.keyboard.press("ArrowRight"); await p.waitForTimeout(200);
  const sel = await tabs.nth(1).getAttribute("aria-selected"); ok("ArrowRight selects next tab", sel === "true");
  ok("panel content changes", (await p.getByRole("tabpanel").innerText()) !== before);
  await p.keyboard.press("End"); ok("End selects last tab", (await tabs.nth(n - 1).getAttribute("aria-selected")) === "true");
  await p.keyboard.press("Home"); ok("Home selects first tab", (await tabs.first().getAttribute("aria-selected")) === "true");
  await p.locator("#research-orbit, [id*=orbit]").first().screenshot({ path: `${out}/orbit.png` }).catch(() => {}); }
// galleries + lightbox
{ const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); await p.goto(base + "/experience/", { waitUntil: "networkidle" });
  const d = p.locator("details").first(); await d.locator("summary").click(); ok("experience gallery <details> opens", await d.evaluate(e => e.open));
  await p.screenshot({ path: `${out}/experience-gallery-open.png` });
  await p.goto(base + "/photography/", { waitUntil: "networkidle" }); const btn = p.locator("main button, main a[href*='images']").filter({ has: p.locator("img") }).first();
  if (await btn.count()) { await btn.click(); await p.waitForTimeout(400); const dlg = p.getByRole("dialog"); ok("photo opens in dialog", await dlg.count() > 0);
    if (await dlg.count()) { await p.screenshot({ path: `${out}/lightbox.png` }); await p.keyboard.press("Escape"); await p.waitForTimeout(300); ok("Escape closes dialog", (await p.getByRole("dialog").count()) === 0 || !(await p.getByRole("dialog").isVisible())); } }
  else ok("photo opens in dialog", false, "no clickable image found"); }
// 200% text zoom at 1280 (emulated: 640 css px viewport equivalent) + 400% reflow
for (const [label, w] of [["zoom200-1280", 640], ["zoom400-1280", 320]]) { const p = await (await b.newContext({ viewport: { width: w, height: 800 } })).newPage();
  for (const r of ["/", "/research/", "/publications/", "/experience/", "/contact/"]) { await p.goto(base + r, { waitUntil: "networkidle" });
    const o = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); ok(`${label} no horizontal scroll ${r}`, o <= 1, `overflow=${o}`); }
  await p.goto(base + "/", { waitUntil: "networkidle" }); await p.screenshot({ path: `${out}/${label}-home.png` }); }
// reduced motion
{ const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })).newPage(); await p.goto(base + "/", { waitUntil: "networkidle" });
  const anim = await p.evaluate(() => [...document.querySelectorAll("*")].filter(e => { const s = getComputedStyle(e); return s.animationName !== "none" && parseFloat(s.animationDuration) > 0.01 && s.animationIterationCount === "infinite"; }).map(e => String(e.className).slice(0, 30)));
  ok("reduced motion: no infinite animations", anim.length === 0, JSON.stringify(anim)); }
fs.writeFileSync(`${out}/interaction-results.json`, JSON.stringify(res, null, 1)); await b.close();
