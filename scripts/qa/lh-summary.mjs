// usage: node lh-summary.mjs <dir>  — summarises Lighthouse JSON reports (medians for repeated runs)
import fs from "node:fs"; const dir = process.argv[2];
const rows = fs.readdirSync(dir).filter(f => f.endsWith(".json") && f !== "summary.json").sort().map(f => { const j = JSON.parse(fs.readFileSync(`${dir}/${f}`)); const c = j.categories, a = j.audits;
  if (j.runtimeError || !a["largest-contentful-paint"]?.numericValue) return { run: f.replace(".json", ""), error: j.runtimeError?.code ?? "NO_LCP", perf: null };
  return { run: f.replace(".json", ""), error: j.runtimeError?.code, perf: Math.round(c.performance.score * 100), a11y: Math.round(c.accessibility.score * 100), bp: Math.round(c["best-practices"].score * 100), seo: Math.round(c.seo.score * 100),
    lcp_s: +(a["largest-contentful-paint"].numericValue / 1000).toFixed(2), cls: +a["cumulative-layout-shift"].numericValue.toFixed(3), tbt_ms: Math.round(a["total-blocking-time"].numericValue), fcp_s: +(a["first-contentful-paint"].numericValue / 1000).toFixed(2), si_s: +(a["speed-index"].numericValue / 1000).toFixed(2), form: j.configSettings.formFactor, ver: j.lighthouseVersion }; });
fs.writeFileSync(`${dir}/summary.json`, JSON.stringify(rows, null, 1)); console.table(rows);
const m = rows.filter(r => r.run.startsWith("home-mobile-run") && !r.error); const med = k => [...m.map(r => r[k])].sort((x, y) => x - y)[Math.floor(m.length / 2)];
console.log("home mobile n=" + m.length, "perf median", med("perf"), "range", Math.min(...m.map(r => r.perf)) + "-" + Math.max(...m.map(r => r.perf)), "LCP median", med("lcp_s"), "range", Math.min(...m.map(r => r.lcp_s)) + "-" + Math.max(...m.map(r => r.lcp_s)), "CLS median", med("cls"));
