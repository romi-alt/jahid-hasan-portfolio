// usage: node shots.mjs <base> <outdir> [routesCsv]
import { createRequire } from "node:module"; const require = createRequire(process.cwd() + "/package.json"); const { chromium } = require("playwright");
import fs from "node:fs";
const [base, out, only] = process.argv.slice(2);
const routes = [["home","/"],["research","/research/"],["research-detail","/research/poultry-liver-transcriptome-heat-stress/"],["publications","/publications/"],["education","/education/"],["experience","/experience/"],["gallery","/photography/"],["contact","/contact/"],["about","/about/"],["recognition","/recognition/"],["cv","/cv/"],["404","/nope/"]].filter(([n]) => !only || only.split(",").includes(n));
const vps = [["desktop",1440,900],["tablet",820,1180],["mobile",390,844]];
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch();
const heights = {};
for (const [v,w,h] of vps) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  for (const [n, r] of routes) {
    await p.goto(base + r, { waitUntil: "networkidle" });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } window.scrollTo(0, 0); });
    await p.waitForTimeout(300);
    heights[`${n}@${v}`] = await p.evaluate(() => document.documentElement.scrollHeight);
    await p.screenshot({ path: `${out}/${n}-${v}-full.png`, fullPage: true });
    await p.screenshot({ path: `${out}/${n}-${v}-fold.png` });
  }
  // nav states
  if (v === "mobile") { await p.goto(base + "/"); const t = p.getByRole("button", { name: "Open menu" }); if (await t.count()) { await t.click(); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/navigation-mobile-open.png` }); } }
  if (v === "desktop") { await p.goto(base + "/research/"); await p.mouse.wheel(0, 700); await p.waitForTimeout(400); await p.screenshot({ path: `${out}/navigation-desktop-scrolled.png`, clip: { x: 0, y: 0, width: w, height: 140 } }); await p.goto(base + "/"); await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/footer-desktop.png` }); }
  await ctx.close();
}
fs.writeFileSync(`${out}/heights.json`, JSON.stringify(heights, null, 1));
await b.close(); console.log(JSON.stringify(heights));
