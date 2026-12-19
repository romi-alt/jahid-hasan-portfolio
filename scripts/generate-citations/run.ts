// Writes /public/citations/<key>.bib and .ris for every publication, from src/content/publications.ts.
import fs from "node:fs";
import path from "node:path";
import { publications } from "../../src/content/publications";
import { bibtex, bibtexKey, ris } from "../../src/lib/citations";

const dir = path.join(process.cwd(), "public/citations");
fs.mkdirSync(dir, { recursive: true });
for (const f of fs.readdirSync(dir)) fs.unlinkSync(path.join(dir, f));
for (const p of publications) {
  const key = bibtexKey(p);
  fs.writeFileSync(path.join(dir, `${key}.bib`), bibtex(p));
  fs.writeFileSync(path.join(dir, `${key}.ris`), ris(p));
  console.log("citation", key);
}
