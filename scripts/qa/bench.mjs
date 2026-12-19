import { createRequire } from "node:module"; import fs from "node:fs";
const require = createRequire(process.cwd() + "/package.json"); const { chromium } = require("playwright");
const sites = [
 ["extavour-harvard","https://www.extavourlab.com/"],["duan-cornell","https://blogs.cornell.edu/duanlab/"],
 ["penagaricano-uwmadison","https://fpenagaricanolab.cals.wisc.edu/"],["animalbiotech-ucdavis","https://animalbiotech.ucdavis.edu/"],
 ["abg-wageningen","https://www.wur.nl/en/chair-groups/animal-breeding-and-genomics"],["ggab-roslin-edinburgh","https://www.ed.ac.uk/roslin/global-genomics-animal-breeding"],
 ["pritchard-stanford","https://web.stanford.edu/group/pritchardlab/home.html"],["burge-mit","https://burgelab.mit.edu/"],
 ["evogenomics-copenhagen","https://globe.ku.dk/research/evogenomics/"],["ag-eth","https://ag.ethz.ch/"],
 ["academicpages-template","https://academicpages.github.io/"],["gen-cambridge","https://www.gen.cam.ac.uk/"],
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
fs.writeFileSync("./audit/evidence/benchmarks.json", JSON.stringify(out, null, 1)); await b.close();
