#!/usr/bin/env node
/** Usage: npm run build && npm run check:privacy   — exits 1 if anything private is found in out/. */
import path from "node:path";
import fs from "node:fs";
import { scan } from "./scan.mjs";

const out = path.join(process.cwd(), "out");
if (!fs.existsSync(out)) { console.error("No out/ directory. Run `npm run build` first."); process.exit(1); }
const { files, hits, denylistSize } = scan(out);
if (!denylistSize) console.warn("Note: private-source/privacy-denylist.json not found — only generic rules were applied.");
if (hits.length) { console.error(`Privacy check FAILED (${hits.length}):\n` + hits.map((h) => "  - " + h).join("\n")); process.exit(1); }
console.log(`Privacy check passed: ${files.length} files scanned, ${denylistSize} exact identifiers + generic rules.`);
