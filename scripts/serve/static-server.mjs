// Minimal static server for the exported site (used by the Playwright suite and Lighthouse runs). Serves out/404.html for misses.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { localHeaders as securityHeaders } from "../headers/headers.mjs";

const root = path.resolve(process.argv[2] ?? "out");
const port = Number(process.argv[3] ?? 4321);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".woff2": "font/woff2", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png", ".pdf": "application/pdf",
  ".bib": "application/x-bibtex; charset=utf-8", ".ris": "application/x-research-info-systems; charset=utf-8", ".txt": "text/plain", ".xml": "application/xml", ".webmanifest": "application/manifest+json" };

http.createServer((req, res) => {
  let p = decodeURIComponent((req.url ?? "/").split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  let file = path.join(root, path.normalize(p));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (!fs.existsSync(file) && fs.existsSync(file + "/index.html")) { res.writeHead(308, { Location: p + "/", ...securityHeaders }); return res.end(); }
  let status = 200;
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) { file = path.join(root, "404.html"); status = 404; }
  const type = types[path.extname(file)] ?? "application/octet-stream";
  const headers = { "Content-Type": type, "Cache-Control": "no-store", Vary: "Accept-Encoding", ...securityHeaders };
  // Compress text like every production static host does, so local measurements are representative.
  const enc = String(req.headers["accept-encoding"] ?? "");
  const compressible = /text|javascript|json|xml|svg|bibtex|research-info|manifest/.test(type);
  if (compressible && /\bbr\b/.test(enc)) {
    res.writeHead(status, { ...headers, "Content-Encoding": "br" });
    return fs.createReadStream(file).pipe(zlib.createBrotliCompress()).pipe(res);
  }
  if (compressible && /\bgzip\b/.test(enc)) {
    res.writeHead(status, { ...headers, "Content-Encoding": "gzip" });
    return fs.createReadStream(file).pipe(zlib.createGzip()).pipe(res);
  }
  res.writeHead(status, headers);
  fs.createReadStream(file).pipe(res);
}).listen(port, () => console.log(`serving ${root} on http://localhost:${port}`));
