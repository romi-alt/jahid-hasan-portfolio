/** Exports the PNG masters to responsive AVIF + WebP in public/images/hero. Usage: node scripts/render-hero/export.mjs <masters-dir> */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
const dir = process.argv[2];
const out = "public/images/hero";
fs.mkdirSync(out, { recursive: true });
const jobs = { desktop: [1280, 1920, 2560], tablet: [1024, 1536], mobile: [640, 828, 1080], orbital: [480, 800, 1200] };
for (const [v, widths] of Object.entries(jobs)) {
  const name = v === "orbital" ? "orbital" : `hero-${v}`;
  for (const w of widths) {
    const img = sharp(path.join(dir, `${v}-master.png`)).resize({ width: w });
    await img.clone().avif({ quality: 52, effort: 6 }).toFile(`${out}/${name}-${w}.avif`);
    await img.clone().webp({ quality: 74, effort: 6 }).toFile(`${out}/${name}-${w}.webp`);
  }
}
for (const f of fs.readdirSync(out)) console.log(f, (fs.statSync(`${out}/${f}`).size / 1024).toFixed(0) + " KB");
