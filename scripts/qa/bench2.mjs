import { createRequire } from "node:module"; import fs from "node:fs";
const require = createRequire(process.cwd() + "/package.json"); const { chromium } = require("playwright");
const sites = [
 ["ggab-roslin-edinburgh","https://vet.ed.ac.uk/roslin/research/divisions/quantitative-biology/global-genomics-and-animal-breeding-group"],
 ["vaneenennaam-ucdavis","https://animalscience.ucdavis.edu/people/faculty/alison-van-eenennaam"],
 ["teichmann-cambridge","https://www.teichlab.org/"],
 ["penagaricano-research","https://fpenagaricanolab.cals.wisc.edu/research.html"],
 ["roslin-institute","https://www.ed.ac.uk/roslin"],
];
const b = await chromium.launch(); const out = [];
for (const [id, url] of sites) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage();
  try {
    const r = await p.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 }); await p.waitForTimeout(3000);
    const info = await p.evaluate(() => ({ title: document.title, h1: [...document.querySelectorAll("h1")].map(h => h.textContent.trim().replace(/\s+/g," ").slice(0,80)).slice(0,2),
      nav: [...document.querySelectorAll("nav a, header a")].map(a => a.textContent.trim().replace(/\s+/g," ")).filter(t => t && t.length < 30).slice(0, 18),
      height: document.documentElement.scrollHeight, viewportMeta: !!document.querySelector("meta[name=viewport]"),
      hasPubs: /publication/i.test(document.body.innerText), hasOrcid: !!document.querySelector("a[href*='orcid.org']"), hasScholar: !!document.querySelector("a[href*='scholar.google']"),
      font: getComputedStyle(document.querySelector("h1")||document.body).fontFamily.split(",")[0], bodyFont: getComputedStyle(document.body).fontFamily.split(",")[0] }));
    await p.screenshot({ path: `./audit/screenshots/benchmarks/${id}--1440.jpg`, type: "jpeg", quality: 55 });
    out.push({ id, url, status: r.status(), finalUrl: p.url(), ...info }); console.log(id, r.status(), info.title.slice(0,60));
  } catch (e) { out.push({ id, url, error: e.message.split("\n")[0] }); console.log(id, "ERR", e.message.split("\n")[0].slice(0,80)); }
  await ctx.close();
}
fs.writeFileSync("./audit/evidence/benchmarks-2.json", JSON.stringify(out, null, 1)); await b.close();
