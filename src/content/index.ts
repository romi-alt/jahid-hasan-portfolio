import { projects } from "./research";
import { publications, presentations } from "./publications";
import { experience } from "./experience";
import { education, graduateCoursework } from "./education";
import { skillGroups } from "./skills";
import { recognition } from "./awards";
import imagesJson from "./generated/images.json";
import {
  projectSchema, publicationSchema, presentationSchema, experienceSchema, educationSchema,
  courseSchema, skillGroupSchema, recognitionSchema,
} from "@/lib/content-validation";
import { z } from "zod";

export type ImageAsset = {
  id: string; category: string; width: number; height: number; alt: string; caption: string;
  group: string | null; srcSet: { w: number; src: string }[]; placeholder: string;
};
import { frameworkNodes } from "./framework";
export { frameworkNodes, frameworkCaption } from "./framework";
export const images = imagesJson as Record<string, ImageAsset>;

/** Validates every content collection and every cross-reference. Throws on any error (fails the build). */
export function validateContent() {
  z.array(projectSchema).parse(projects);
  z.array(publicationSchema).parse(publications);
  z.array(presentationSchema).parse(presentations);
  z.array(experienceSchema).parse(experience);
  z.array(educationSchema).parse(education);
  z.array(courseSchema).parse(graduateCoursework);
  z.array(skillGroupSchema).parse(skillGroups);
  z.array(recognitionSchema).parse(recognition);

  const errors: string[] = [];
  const slugs = new Set(projects.map((p) => p.slug));
  const pubIds = new Set(publications.map((p) => p.id));
  const expIds = new Set(experience.map((e) => e.id));
  const presIds = new Set(presentations.map((p) => p.id));
  const courseCodes = new Set(graduateCoursework.map((c) => c.code));
  const img = (id: string, where: string) => { if (!images[id]) errors.push(`${where}: unknown image "${id}"`); };
  if (slugs.size !== projects.length) errors.push("duplicate project slugs");
  for (const p of projects) {
    p.relatedProjects.forEach((s) => !slugs.has(s) && errors.push(`${p.slug}: unknown related project ${s}`));
    p.publications.forEach((s) => !pubIds.has(s) && errors.push(`${p.slug}: unknown publication ${s}`));
    p.gallery.forEach((g) => img(g, p.slug));
    if (p.heroImage) img(p.heroImage, p.slug);
    if (p.status !== "published" && p.approvedFindings.length === 0 && !p.findingsNote && p.kind !== "applied")
      errors.push(`${p.slug}: needs findingsNote when there are no approved findings`);
  }
  for (const n of frameworkNodes) {
    n.projects.forEach((s) => !slugs.has(s) && errors.push(`framework ${n.id}: unknown project ${s}`));
    if (!n.projects.length && !n.link) errors.push(`framework ${n.id}: needs projects or a link`);
  }
  for (const pub of publications) {
    if (pub.candidateAuthorIndex >= pub.authors.length || pub.authors[pub.candidateAuthorIndex].family !== "Hasan")
      errors.push(`${pub.id}: candidateAuthorIndex does not point to Hasan`);
    if (pub.relatedProject && !slugs.has(pub.relatedProject)) errors.push(`${pub.id}: unknown project`);
  }
  for (const e of experience) {
    e.relatedProjects.forEach((s) => !slugs.has(s) && errors.push(`${e.id}: unknown project ${s}`));
    e.images.forEach((i) => img(i, e.id));
  }
  for (const r of recognition) if (r.image) img(r.image, r.id);
  for (const g of skillGroups)
    for (const it of g.items)
      for (const ev of it.evidence)
        if (!(slugs.has(ev) || expIds.has(ev) || courseCodes.has(ev) || presIds.has(ev) || ev === "cv"))
          errors.push(`skill "${it.name}": unknown evidence "${ev}"`);
  if (errors.length) throw new Error("Content validation failed:\n" + errors.join("\n"));
  return true;
}

export { projects, publications, presentations, experience, education, graduateCoursework, skillGroups, recognition };
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const sortedProjects = () => [...projects].sort((a, b) => a.order - b.order);
