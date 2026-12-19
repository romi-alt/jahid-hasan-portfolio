// Generates responsive WebP derivatives for curated assets.
// Usage: node scripts/optimize-images/run.mjs   (requires private-source/ to be present locally)
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { assets, photos, SRC_WEB, SRC_CERT } from './assets.mjs';

const ROOT = process.cwd();
const WIDTHS = [480, 960, 1600];
const out = {};
const all = [...assets, ...photos];
for (const a of all) {
  const src = path.join(ROOT, a.from === 'cert' ? SRC_CERT : SRC_WEB, a.src);
  if (!fs.existsSync(src)) { console.error('missing', src); process.exitCode = 1; continue; }
  const dir = path.join(ROOT, 'public/images', a.category);
  fs.mkdirSync(dir, { recursive: true });
  // rotate() applies EXIF orientation; metadata is stripped by default (no GPS/EXIF published).
  const base = sharp(src).rotate();
  const meta = await base.metadata();
  const w0 = meta.autoOrient?.width ?? meta.width; const h0 = meta.autoOrient?.height ?? meta.height;
  const widths = WIDTHS.filter((w) => w < w0).concat(w0 > 1600 ? [] : [w0]);
  const files = [];
  for (const w of [...new Set(widths)]) {
    const file = `${a.id}-${w}.webp`;
    await sharp(src).rotate().resize({ width: w }).webp({ quality: 78 }).toFile(path.join(dir, file));
    files.push({ w, src: `/images/${a.category}/${file}` });
  }
  const blur = await sharp(src).rotate().resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
  out[a.id] = { id: a.id, category: a.category, width: w0, height: h0, alt: a.alt, caption: a.caption, group: a.group ?? null,
    srcSet: files, placeholder: `data:image/webp;base64,${blur.toString('base64')}` };
  console.log('ok', a.id, w0, h0);
}
fs.mkdirSync(path.join(ROOT, 'src/content/generated'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'src/content/generated/images.json'), JSON.stringify(out, null, 2));
