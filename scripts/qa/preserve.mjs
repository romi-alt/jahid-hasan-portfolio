// Content preservation: every text block of the pre-Session-01 site (4501) is looked up in the new site (4500), all routes combined.
import { createRequire } from "node:module"; const require = createRequire(process.cwd() + "/package.json"); const { chromium } = require("playwright");
import fs from "node:fs";
const routes = ["/","/research/","/research/poultry-liver-transcriptome-heat-stress/","/research/climbing-perch-gonad-transcriptomics/","/research/goat-reproductive-biotechnology/","/research/covid-19-black-bengal-goat-farmers/","/research/whey-drinks-dairy-by-products/","/publications/","/education/","/experience/","/recognition/","/photography/","/about/","/contact/","/cv/"];
const norm = (s) => s.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, "-").replace(/\s+/g, " ").replace(/[^a-z0-9 ]/g, "").trim();
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
const grab = async (base, r) => { await p.goto(base + r, { waitUntil: "networkidle" }); return p.evaluate(() => [...document.querySelectorAll("main h1,main h2,main h3,main h4,main p,main li,main td,main th,main figcaption,main dd,main dt,main summary")].filter(e => !e.querySelector("p,li,h2,h3") ).map(e => e.textContent.replace(/\s+/g, " ").trim()).filter(t => t.length > 3)); };
const after = {}; let allAfter = ""; for (const r of routes) { after[r] = await grab("http://localhost:4500", r); allAfter += " " + norm(after[r].join(" ")); }
const missing = {}; let total = 0, found = 0;
for (const r of routes) { const bef = await grab("http://localhost:4501", r); for (const t of new Set(bef)) { total++; const n = norm(t); if (!n) continue; if (allAfter.includes(n)) found++; else (missing[r] ||= []).push(t); } }
fs.writeFileSync("session-01/qa-func/content-preservation-raw.json", JSON.stringify({ total, found, missing }, null, 1)); console.log(total, found, Object.values(missing).flat().length); await b.close();
