import { createRequire } from "node:module"; import fs from "node:fs";
const require = createRequire(process.cwd() + "/package.json"); const { chromium } = require("playwright");
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1366, height: 900 } })).newPage();
const out = {};
for (const s of ["home","academic","laboratory-experience","research-experience","imagen-ventures-youth-challenge-2023","experiences","photography","award-and-achievements"]) {
  const r = await p.goto("https://sites.google.com/ansvm.pstu.ac.bd/jahid-hasan/" + s, { waitUntil: "networkidle", timeout: 60000 });
  out[s] = { status: r.status(), text: await p.evaluate(() => document.body.innerText), imgs: await p.$$eval("img", (i) => i.length) };
  console.log(s, r.status(), out[s].text.length, out[s].imgs);
}
fs.writeFileSync("audit/evidence/gsite-live.json", JSON.stringify(out, null, 1)); await b.close();
