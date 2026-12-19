// Audit capture: full-page screenshots at 9 viewports + per-page metrics. Read-only against http://localhost:4400
import { createRequire } from "node:module"; const require = createRequire(process.cwd() + "/package.json"); const { chromium } = require("playwright");
import fs from "node:fs";
import path from "node:path";

const BASE = "http://localhost:4400";
const OUT = "./audit";
const routes = [
  ["home", "/"], ["research", "/research/"],
  ["project-poultry", "/research/poultry-liver-transcriptome-heat-stress/"],
  ["project-perch", "/research/climbing-perch-gonad-transcriptomics/"],
  ["project-goat", "/research/goat-reproductive-biotechnology/"],
  ["project-covid", "/research/covid-19-black-bengal-goat-farmers/"],
  ["project-whey", "/research/whey-drinks-dairy-by-products/"],
  ["publications", "/publications/"], ["experience", "/experience/"], ["education", "/education/"],
  ["recognition", "/recognition/"], ["photography", "/photography/"], ["about", "/about/"],
  ["cv", "/cv/"], ["contact", "/contact/"], ["404", "/this-page-does-not-exist/"],
];
const viewports = [
  ["desktop", "1920x1080", 1920, 1080], ["desktop", "1440x900", 1440, 900], ["desktop", "1366x768", 1366, 768],
  ["desktop", "1280x800", 1280, 800], ["tablet", "1024x768", 1024, 768], ["tablet", "768x1024", 768, 1024],
  ["mobile", "390x844", 390, 844], ["mobile", "360x800", 360, 800], ["mobile", "320x568", 320, 568],
];
const fullSet = new Set(["home", "research", "project-poultry", "publications", "experience", "education", "contact", "about"]);

const metricsFn = () => {
  const vw = document.documentElement.clientWidth;
  const res = { scrollWidth: document.documentElement.scrollWidth, clientWidth: vw, pageHeight: document.documentElement.scrollHeight };
  res.hOverflow = res.scrollWidth > vw + 1;
  const offenders = [];
  for (const el of document.querySelectorAll("body *")) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.position === "fixed" || el.closest("dialog") || el.closest("[aria-hidden=true]")) continue;
    if (r.right > vw + 1 && !el.closest(".overflow-x-auto,[role=region]")) {
      // skip if any ancestor clips overflow
      let p = el.parentElement, clipped = false;
      while (p && p !== document.body) { const s = getComputedStyle(p); if (/(hidden|clip|auto|scroll)/.test(s.overflowX)) { clipped = true; break; } p = p.parentElement; }
      if (!clipped) offenders.push(`${el.tagName.toLowerCase()}.${(el.className?.toString?.() || "").slice(0, 60)} right=${Math.round(r.right)}`);
    }
  }
  res.overflowOffenders = offenders.slice(0, 5);
  // touch targets
  const small24 = [], small44 = [];
  for (const el of document.querySelectorAll("a[href], button, [role=button], input, summary")) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || el.closest("dialog:not([open])") || el.closest("[hidden]")) continue;
    const inline = cs.display === "inline" && el.closest("p, li, dd, figcaption, td");
    const label = (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40);
    if (r.height < 24 || r.width < 24) small24.push({ label, w: Math.round(r.width), h: Math.round(r.height), inline: !!inline });
    else if (r.height < 44 || r.width < 44) small44.push(label);
  }
  res.targetsUnder24 = small24.filter((t) => !t.inline);
  res.inlineLinksUnder24 = small24.filter((t) => t.inline).length;
  res.targetsUnder44 = small44.length;
  // typography
  let minFont = 99, minFontText = "";
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const t = walker.currentNode; const txt = t.textContent.trim(); if (!txt) continue;
    const el = t.parentElement; if (!el || el.closest(".sr-only,[aria-hidden=true],dialog,script,style")) continue;
    const r = el.getBoundingClientRect(); if (!r.width) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < minFont) { minFont = fs; minFontText = txt.slice(0, 40); }
  }
  res.minFontPx = minFont; res.minFontText = minFontText;
  const h1 = document.querySelectorAll("h1");
  res.h1Count = h1.length;
  res.h1 = h1[0] ? { text: h1[0].textContent.trim().slice(0, 80), size: getComputedStyle(h1[0]).fontSize, lh: getComputedStyle(h1[0]).lineHeight, family: getComputedStyle(h1[0]).fontFamily.split(",")[0] } : null;
  // heading skips
  const hs = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter((h) => !h.closest("dialog"));
  const skips = []; let prev = 0;
  for (const h of hs) { const l = +h.tagName[1]; if (prev && l > prev + 1) skips.push(`${h.tagName}:"${h.textContent.trim().slice(0, 40)}" after h${prev}`); prev = l; }
  res.headingSkips = skips;
  res.headingOutline = hs.map((h) => `${h.tagName}:${h.textContent.trim().replace(/\s+/g, " ").slice(0, 50)}`);
  // paragraph measure (approx chars per line) for body paragraphs
  const ps = [...document.querySelectorAll("main p")].filter((p) => p.textContent.trim().length > 120);
  const measures = ps.map((p) => { const cs = getComputedStyle(p); const fsz = parseFloat(cs.fontSize); return Math.round(p.getBoundingClientRect().width / (fsz * 0.5)); });
  res.paraMeasureMaxCh = measures.length ? Math.max(...measures) : null;
  res.paraMeasureMedianCh = measures.length ? measures.sort((a, b) => a - b)[Math.floor(measures.length / 2)] : null;
  const bodyP = ps[0]; res.bodyFont = bodyP ? { size: getComputedStyle(bodyP).fontSize, lh: getComputedStyle(bodyP).lineHeight, family: getComputedStyle(bodyP).fontFamily.split(",")[0] } : null;
  res.imgsNoAlt = [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt")).length;
  const hdr = document.querySelector("header"); res.headerHeight = hdr ? Math.round(hdr.getBoundingClientRect().height) : null;
  const strip = document.querySelector("body > div, header")?.previousElementSibling;
  res.firstFoldCtas = [...document.querySelectorAll("main a, main button")].filter((a) => { const r = a.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0 && r.width > 0; }).map((a) => a.textContent.trim().replace(/\s+/g, " ").slice(0, 30)).slice(0, 10);
  return res;
};

const browser = await chromium.launch();
const results = [];
const consoleLog = [];
for (const [cat, vlabel, w, h] of viewports) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  for (const [name, route] of routes) {
    const page = await ctx.newPage();
    const errs = [], failed = [];
    page.on("console", (m) => { if (["error", "warning"].includes(m.type())) errs.push(`${m.type()}: ${m.text().slice(0, 200)}`); });
    page.on("pageerror", (e) => errs.push(`pageerror: ${e.message}`));
    page.on("response", (r) => { if (r.status() >= 400 && !(name === "404" && r.url().includes("this-page"))) failed.push(`${r.status()} ${r.url()}`); });
    page.on("requestfailed", (r) => failed.push(`FAILED ${r.url()} ${r.failure()?.errorText}`));
    const resp = await page.goto(BASE + route, { waitUntil: "networkidle" });
    // scroll to trigger lazy images, then back
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(250);
    const m = await page.evaluate(metricsFn);
    results.push({ page: name, route, viewport: vlabel, status: resp.status(), ...m, consoleErrors: errs, failedRequests: failed });
    if (errs.length || failed.length) consoleLog.push({ page: name, viewport: vlabel, errs, failed });
    if (fullSet.has(name) || ["1440x900", "768x1024", "390x844"].includes(vlabel)) {
      await page.screenshot({ path: path.join(OUT, "screenshots", cat, `${name}--${vlabel}.jpg`), fullPage: true, type: "jpeg", quality: 55 });
    }
    await page.close();
  }
  await ctx.close();
  console.log("done", vlabel);
}
fs.writeFileSync(path.join(OUT, "evidence", "page-metrics.json"), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(OUT, "evidence", "console-and-network.json"), JSON.stringify(consoleLog, null, 1));
await browser.close();
