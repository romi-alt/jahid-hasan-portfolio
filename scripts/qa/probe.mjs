import { createRequire } from "node:module";
const require = createRequire(process.cwd() + "/package.json");
const { chromium } = require("playwright");
const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1280, height: 800 } }); const p = await c.newPage();
await p.goto("http://localhost:4400/photography/"); await p.locator("ul button").first().click(); await p.waitForTimeout(400);
const modal = await p.evaluate(() => document.querySelector("dialog[open]").matches(":modal"));
const seq = []; for (let i = 0; i < 8; i++) { await p.keyboard.press("Tab"); seq.push(await p.evaluate(() => document.activeElement.tagName + ":" + (document.activeElement.textContent || "").trim().slice(0, 20))); }
console.log("modal", modal, seq.join(" | "));
await p.keyboard.press("Escape");
for (const r of ["/", "/education/"]) {
await p.goto("http://localhost:4400" + r); await p.addStyleTag({ content: "html{font-size:200% !important}" }); await p.waitForTimeout(200);
const off = await p.evaluate(() => { const vw = document.documentElement.clientWidth; const o = []; for (const el of document.querySelectorAll("body *")) { const r = el.getBoundingClientRect(); if (r.right > vw + 2 && r.width) o.push(el.tagName + "." + String(el.className).slice(0, 50) + " w=" + Math.round(r.width) + " right=" + Math.round(r.right) + " txt=" + (el.textContent||"").trim().slice(0,30)); } return o.slice(0, 6); });
console.log(r, off.join("\n  "));
}
await b.close();
