/**
 * Privacy scan of the production output (out/). Shared by `npm run check:privacy` and the Playwright privacy test.
 *
 * Two layers:
 *  1. Generic rules that live in the public code: phone-number shapes, unexpected e-mail addresses, labels such as
 *     "Date of Birth" or "Student ID", source maps, raw originals (jpg/zip/docx) and references to private-source.
 *  2. Exact identifiers (ID numbers, referees' addresses, …) read from private-source/privacy-denylist.json.
 *     That file is never committed or deployed, so the identifiers themselves are not published by the check.
 */
import fs from "node:fs";
import path from "node:path";

const TEXT = /\.(html|js|json|txt|xml|css|bib|ris|webmanifest|svg|rsc)$/;
const ALLOWED_EMAILS = new Set(["jahidhasanpstu44@gmail.com"]);
const RULES = [
  { name: "Bangladeshi mobile number", re: /(?:\+?880[\s-]?|\b)01[3-9]\d{2}[\s-]?\d{6}\b/g },
  { name: "Thai mobile number", re: /(?:\+66[\s-]?|\b0)[689]\d[\s-]?\d{3}[\s-]?\d{4}\b/g },
  { name: "date-of-birth label", re: /\b(?:date of birth|DOB|birth ?date)\b/gi },
  { name: "student/registration ID label", re: /\b(?:student (?:id|no)|registration (?:no|number)|serial (?:no|number)|verification code)\b/gi },
  { name: "private-source reference", re: /private-source/g },
];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]));
}

export function loadDenylist(root = process.cwd()) {
  const f = path.join(root, "private-source/privacy-denylist.json");
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")).strings : [];
}

export function scan(outDir, denylist = loadDenylist()) {
  const hits = [];
  const files = walk(outDir);
  for (const f of files) {
    const rel = path.relative(outDir, f);
    if (f.endsWith(".map")) hits.push(`source map shipped: ${rel}`);
    if (/\.(jpe?g|png|zip|docx?|pdf)$/i.test(f) && !/^(og\/og-default\.png|documents\/jahid-hasan-academic-cv\.pdf|icon.*\.png|apple-icon.*\.png)$/.test(rel.replaceAll("\\", "/")))
      hits.push(`unexpected binary/original file: ${rel}`);
    if (!TEXT.test(f)) continue;
    const text = fs.readFileSync(f, "utf8");
    for (const s of denylist) if (text.includes(s)) hits.push(`${rel}: denylisted identifier (${s.length} chars)`);
    for (const r of RULES) for (const m of text.matchAll(r.re)) hits.push(`${rel}: ${r.name} "${m[0]}"`);
    for (const m of text.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g))
      if (!ALLOWED_EMAILS.has(m[0].toLowerCase()) && !/\.(png|webp|svg|js)$/.test(m[0])) hits.push(`${rel}: unexpected e-mail "${m[0]}"`);
  }
  return { files, hits: [...new Set(hits)], denylistSize: denylist.length };
}
