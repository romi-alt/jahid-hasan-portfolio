/**
 * Generates public/documents/jahid-hasan-academic-cv.pdf from the built /cv/ page (selectable text, A4).
 * Usage: npm run build && npm run cv:pdf   (the PDF is written to public/documents and copied into out/documents)
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { PDFDocument } from "pdf-lib";

const OUT = path.join(process.cwd(), "out");
const TARGETS = [path.join(process.cwd(), "public/documents"), path.join(OUT, "documents")];
const types: Record<string, string> = {
  ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2",
  ".webp": "image/webp", ".svg": "image/svg+xml",
};

if (!fs.existsSync(path.join(OUT, "cv/index.html"))) {
  console.error("Run `npm run build` first.");
  process.exit(1);
}

const server = http.createServer((req, res) => {
  let p = decodeURIComponent((req.url ?? "/").split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(OUT, path.normalize(p));
  if (!file.startsWith(OUT) || !fs.existsSync(file)) { res.statusCode = 404; res.end(); return; }
  res.setHeader("Content-Type", types[path.extname(file)] ?? "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});

server.listen(0, async () => {
  const port = (server.address() as { port: number }).port;
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`http://localhost:${port}/cv/`, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print" });
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    tagged: true,
    outline: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate:
      '<div style="width:100%;font-size:7.5pt;color:#4d616b;font-family:Arial,sans-serif;padding:0 16mm;display:flex;justify-content:space-between"><span>Jahid Hasan — Academic CV</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
  });
  await browser.close();
  server.close();

  const doc = await PDFDocument.load(pdf);
  doc.setTitle("Jahid Hasan — Academic CV");
  doc.setAuthor("Jahid Hasan");
  doc.setSubject("Academic curriculum vitae: animal science, transcriptomics and gene expression under environmental stress");
  doc.setKeywords(["Jahid Hasan", "CV", "transcriptomics", "gene expression", "environmental stress", "RNA-seq", "Suranaree University of Technology"]);
  doc.setCreator("jahid-hasan-academic-portfolio");
  doc.setProducer("Chromium + pdf-lib");
  doc.setLanguage("en-GB");
  const bytes = await doc.save();
  for (const dir of TARGETS) {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "jahid-hasan-academic-cv.pdf"), bytes);
  }
  console.log(`CV PDF written (${doc.getPageCount()} pages, ${(bytes.length / 1024).toFixed(0)} KB)`);
});
