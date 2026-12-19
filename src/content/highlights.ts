/**
 * Home-page summaries derived from the other content files (audit AUD-046: no academic facts are typed into page code).
 * Change a degree, grade or date in education.ts / experience.ts and the home page follows.
 */
import { education } from "./education";
import { experience } from "./experience";
import { recognition } from "./awards";
import { skillGroups } from "./skills";

const byId = <T extends { id: string }>(list: T[], id: string) => {
  const item = list.find((x) => x.id === id);
  if (!item) throw new Error(`highlights: unknown id ${id}`);
  return item;
};

const yearsOf = (period: string) => {
  const ys = period.match(/\d{4}/g) ?? [];
  if (/present/i.test(period)) return `${ys[0]} – now`;
  return ys.length > 1 && ys[0] !== ys[ys.length - 1] ? `${ys[0]} – ${ys[ys.length - 1]}` : ys[0] ?? period;
};

/** Compact facts for the "Meet the researcher" section. */
export function researcherFacts() {
  const msc = byId(education, "msc");
  const bsc = byId(education, "bsc");
  const scholarship = recognition.find((r) => r.group === "scholarship");
  return [
    { label: "Current degree", value: `MSc, ${msc.field}`, note: `${msc.institution} · ${msc.grade ?? ""}`.replace(/ · $/, "") },
    { label: "First degree", value: `BSc, ${bsc.field}`, note: `${bsc.institution} · ${bsc.grade ?? ""}`.replace(/ · $/, "") },
    ...(scholarship ? [{ label: "Scholarship", value: scholarship.title, note: scholarship.date }] : []),
  ];
}

/** Academic journey: degrees and research/teaching/training roles, newest first. */
export function journey() {
  const roles = experience
    .filter((e) => e.public !== false && ["research", "teaching", "training"].includes(e.group))
    .map((e) => ({ when: yearsOf(e.period), sort: e.startDate ?? "0", title: e.role, where: e.unit ? `${e.unit}, ${e.organisation}` : e.organisation, kind: "Experience" as const }));
  const degrees = education
    .filter((e) => e.level !== "secondary")
    .map((e) => ({ when: yearsOf(e.period), sort: e.period.match(/\d{4}/)?.[0] ?? "0", title: `${e.degree.replace("Master of Science", "MSc").replace("Bachelor of Science", "BSc")} in ${e.field}`, where: e.institution, kind: "Education" as const }));
  return [...roles, ...degrees].sort((a, b) => b.sort.localeCompare(a.sort));
}

/** A short, evidence-backed selection of techniques (the full list with evidence lives on /experience/#competencies). */
export function selectedTechniques() {
  const pick = ["RNA extraction", "cDNA synthesis", "PCR and RT-qPCR", "Read quality control — FastQC, MultiQC", "Alignment — HISAT2", "Read counting — featureCounts", "Differential gene expression", "Gene Ontology and KEGG enrichment", "Gonadal sampling and histology", "Semen collection, evaluation and preservation"];
  const all = skillGroups.flatMap((g) => g.items.map((i) => i.name));
  const missing = pick.filter((p) => !all.includes(p));
  if (missing.length) throw new Error(`highlights: unknown techniques ${missing.join(", ")}`);
  return pick.map((p) => p.replace(" — ", ": "));
}
