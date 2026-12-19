import type { Publication } from "@/lib/content-validation";

const initials = (given: string) =>
  given.split(/[\s-]+/).filter(Boolean).map((g) => `${g[0]}.`).join(" ");

/** APA 7th edition reference string (plain text). */
export function apa(p: Publication): string {
  const names = p.authors.map((a) => `${a.family}, ${initials(a.given)}`);
  const authorStr = names.length > 1 ? `${names.slice(0, -1).join(", ")}, & ${names[names.length - 1]}` : names[0];
  const vol = p.volume ? `, ${p.volume}` : "";
  const iss = p.issue ? `(${p.issue})` : "";
  const pages = p.pages ? `, ${p.pages}` : "";
  const doi = p.doi ? ` https://doi.org/${p.doi}` : "";
  return `${authorStr} (${p.year}). ${p.title}. ${p.journal}${vol}${iss}${pages}.${doi}`;
}

export function bibtexKey(p: Publication) {
  return `${p.authors[0].family.toLowerCase()}${p.year}${p.title.split(/\W+/).find((w) => w.length > 3)?.toLowerCase() ?? ""}`;
}

const asciiPages = (pages: string | null) => (pages ? pages.replace(/[–—]/g, "--") : "");
const escTex = (s: string) => s.replace(/([&%$#_{}])/g, "\\$1").replace(/[–]/g, "--").replace(/[—]/g, "---");

export function bibtex(p: Publication): string {
  const fields: [string, string | null][] = [
    ["title", `{${escTex(p.title)}}`],
    ["author", p.authors.map((a) => `${a.family}, ${a.given}`).join(" and ")],
    ["journal", escTex(p.journal)],
    ["year", String(p.year)],
    ["volume", p.volume],
    ["number", p.issue],
    ["pages", asciiPages(p.pages)],
    ["doi", p.doi],
    ["issn", p.issn],
    ["publisher", p.publisher],
    ["url", p.doi ? `https://doi.org/${p.doi}` : p.publisherUrl],
  ];
  const body = fields.filter(([, v]) => v).map(([k, v]) => `  ${k} = {${v}}`).join(",\n");
  return `@article{${bibtexKey(p)},\n${body}\n}\n`;
}

export function ris(p: Publication): string {
  const [sp, ep] = (p.pages ?? "").split(/[–-]/);
  const lines = [
    "TY  - JOUR",
    ...p.authors.map((a) => `AU  - ${a.family}, ${a.given}`),
    `TI  - ${p.title}`,
    `T2  - ${p.journal}`,
    `PY  - ${p.year}`,
    p.volume && `VL  - ${p.volume}`,
    p.issue && `IS  - ${p.issue}`,
    sp && `SP  - ${sp}`,
    ep && `EP  - ${ep}`,
    p.doi && `DO  - ${p.doi}`,
    p.issn && `SN  - ${p.issn}`,
    p.publisher && `PB  - ${p.publisher}`,
    p.doi && `UR  - https://doi.org/${p.doi}`,
    ...p.keywords.map((k) => `KW  - ${k}`),
    "ER  - ",
  ].filter(Boolean);
  return lines.join("\r\n") + "\r\n";
}
