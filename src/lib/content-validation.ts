import { z } from "zod";

/** Month-precision date string, e.g. "2025-02". Year-only ("2022") is also accepted. */
const partialDate = z.string().regex(/^\d{4}(-\d{2})?(-\d{2})?$/, "Use YYYY, YYYY-MM or YYYY-MM-DD");
const url = z.url({ protocol: /^https?$/ });
const imageId = z.string().min(1);

export const projectSchema = z.object({
  id: z.string(),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  shortTitle: z.string(),
  category: z.string(),
  kind: z.enum(["thesis", "project", "publication-project", "assistantship", "applied"]),
  /** "project" = dates or status not yet confirmed; rendered neutrally as "Research project". */
  status: z.enum(["ongoing", "completed", "published", "project"]),
  statusLabel: z.string(),
  institution: z.string().nullable(),
  location: z.string().nullable(),
  period: z.string().nullable(),
  startDate: partialDate.nullable(),
  endDate: partialDate.nullable(),
  funding: z.string().nullable(),
  supervisor: z.string().nullable(),
  summary: z.string(),
  /** One-sentence card text (no truncation needed). Inline *emphasis* is allowed, e.g. species names. */
  teaser: z.string().max(130),
  overview: z.array(z.string()).min(1),
  background: z.array(z.string()),
  researchQuestion: z.string().nullable(),
  contributions: z.array(z.string()).min(1),
  methods: z.array(z.string()),
  skills: z.array(z.string()),
  significance: z.array(z.string()),
  approvedFindings: z.array(z.string()),
  findingsNote: z.string().nullable(),
  publications: z.array(z.string()),
  gallery: z.array(imageId),
  heroImage: imageId.nullable(),
  relatedProjects: z.array(z.string()),
  themes: z.array(z.string()),
  featured: z.boolean(),
  order: z.number(),
  lastUpdated: partialDate,
});

export const publicationSchema = z.object({
  id: z.string(),
  title: z.string(),
  authors: z.array(z.object({ given: z.string(), family: z.string() })).min(1),
  candidateAuthorIndex: z.number().int().nonnegative(),
  publicationType: z.enum(["journal-article", "conference-presentation"]),
  journal: z.string(),
  year: z.number().int(),
  volume: z.string().nullable(),
  issue: z.string().nullable(),
  pages: z.string().nullable(),
  doi: z.string().nullable(),
  issn: z.string().nullable(),
  publisher: z.string().nullable(),
  publisherUrl: url.nullable(),
  fullTextUrl: url.nullable(),
  abstract: z.string().nullable(),
  summary: z.string(),
  keywords: z.array(z.string()),
  category: z.string(),
  relatedProject: z.string().nullable(),
  verificationStatus: z.enum(["verified"]),
  verifiedOn: partialDate,
  verificationSources: z.array(z.string()),
});

export const presentationSchema = z.object({
  id: z.string(),
  title: z.string().nullable(),
  format: z.string(),
  event: z.string(),
  organiser: z.string(),
  location: z.string(),
  date: z.string(),
  year: z.number().int(),
  eventUrl: url.nullable(),
  note: z.string().nullable(),
});

export const experienceSchema = z.object({
  id: z.string(),
  group: z.enum(["research", "teaching", "training", "mentoring", "leadership"]),
  role: z.string(),
  organisation: z.string(),
  unit: z.string().nullable(),
  location: z.string().nullable(),
  period: z.string(),
  startDate: partialDate.nullable(),
  endDate: partialDate.nullable(),
  current: z.boolean(),
  summary: z.string().nullable(),
  responsibilities: z.array(z.string()),
  relatedProjects: z.array(z.string()),
  images: z.array(imageId),
  /** false = kept in the record but not shown on the site or in the CV (e.g. undated entries). */
  public: z.boolean().default(true),
});

export const educationSchema = z.object({
  id: z.string(),
  level: z.enum(["graduate", "undergraduate", "secondary"]),
  degree: z.string(),
  field: z.string(),
  institution: z.string(),
  location: z.string(),
  period: z.string(),
  status: z.string(),
  grade: z.string().nullable(),
  notes: z.array(z.string()),
});

export const courseSchema = z.object({
  code: z.string(),
  title: z.string(),
  credits: z.number().nullable(),
  grade: z.string(),
  term: z.string(),
});

export const skillGroupSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  items: z.array(z.object({ name: z.string(), evidence: z.array(z.string()).min(1) })),
});

export const recognitionSchema = z.object({
  id: z.string(),
  group: z.enum(["scholarship", "award", "presentation", "course", "participation", "photography", "skills-certificate"]),
  title: z.string(),
  issuer: z.string(),
  date: z.string(),
  year: z.number().int(),
  description: z.string().nullable(),
  verifyUrl: url.nullable(),
  image: imageId.nullable(),
  evidence: z.string(),
  /** academic items lead the Recognition page; "other" items are listed compactly. */
  tier: z.enum(["academic", "programme", "other"]),
  /** Whether the item appears in the academic CV. */
  inCv: z.boolean(),
});

export type Project = z.infer<typeof projectSchema>;
export type Publication = z.infer<typeof publicationSchema>;
export type Presentation = z.infer<typeof presentationSchema>;
export type Experience = z.input<typeof experienceSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Course = z.infer<typeof courseSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type Recognition = z.infer<typeof recognitionSchema>;
