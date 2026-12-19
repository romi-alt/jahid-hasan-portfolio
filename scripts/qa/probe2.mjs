import { createRequire } from "node:module";
const require = createRequire(process.cwd() + "/package.json"); const { chromium } = require("playwright");
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
for (const r of ["/", "/about/", "/research/poultry-liver-transcriptome-heat-stress/"]) {
await p.goto("http://localhost:4400" + r);
const o = await p.evaluate(() => [...document.querySelectorAll("main p")].filter(x => x.textContent.trim().length > 120).map(x => { const rng = document.createRange(); rng.selectNodeContents(x); const rects = [...rng.getClientRects()]; const lines = new Set(rects.map(q => Math.round(q.top))).size; return { chars: Math.round(x.textContent.length / Math.max(lines,1)), w: Math.round(x.getBoundingClientRect().width), t: x.textContent.trim().slice(0, 50) }; }).sort((a, b) => b.chars - a.chars).slice(0, 3));
console.log(r, JSON.stringify(o));
}
await b.close();
