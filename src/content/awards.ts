import type { Recognition } from "@/lib/content-validation";

/**
 * Recognition, separated by type. `evidence` records the source used (kept for maintainers; not rendered).
 * The 2022 imaGen Ventures Youth Challenge is listed as participation: the available certificate is a
 * certificate of participation. The CV's "Champion" claim is withheld until separate evidence is supplied.
 * `tier` sets the visual hierarchy (audit AUD-013): academic honours lead; programmes next; courses, certificates and
 * photography are listed compactly. `inCv: false` drops minor items from the academic CV (R02 is listed there under
 * conference presentations instead).
 */
export const recognition: Recognition[] = [
  { id: "R01", group: "scholarship", title: "SUT Graduate International Scholarship", issuer: "Suranaree University of Technology", date: "2025", year: 2025,
    description: "Scholarship for international graduate study in the MSc programme in Animal Technology and Innovation.", verifyUrl: null, image: null, evidence: "Both CVs", tier: "academic", inCv: true },
  { id: "R02", group: "presentation", title: "Oral presentation, TSB2026 International Conference", issuer: "Thai Society for Biotechnology · Khon Kaen University", date: "November 2026", year: 2026,
    description: "The 38th Annual Meeting of the Thai Society for Biotechnology and International Conference, Khon Kaen, Thailand.", verifyUrl: "https://tsb2026.kku.ac.th/", image: null, evidence: "Word CV; conference details from the official conference website", tier: "academic", inCv: false },
  { id: "R03", group: "participation", title: "imaGen Ventures Youth Challenge on Climate Change Impact 2022", issuer: "Generation Unlimited Bangladesh, with UNICEF", date: "2022", year: 2022,
    description: "Selected for the GenU Bangladesh imaGen Ventures Youth Challenge programme; returned as a mentor for the 2023 cohort.", verifyUrl: null, image: "cert-genu", evidence: "Certificate of participation", tier: "programme", inCv: true },
  { id: "R04", group: "participation", title: "Agricultural Olympiad 2020 — Round 1", issuer: "Pioneer Hub", date: "2020", year: 2020,
    description: "Participated in the first round.", verifyUrl: null, image: null, evidence: "Both CVs", tier: "other", inCv: false },
  { id: "R05", group: "course", title: "Chicken Behaviour and Welfare", issuer: "The University of Edinburgh, via Coursera", date: "22 June 2020", year: 2020,
    description: "Online non-credit course: avian sensory perception and motivation, behaviour patterns of poultry, welfare standards, and behavioural and physiological assessment of chicken welfare.", verifyUrl: "https://coursera.org/verify/PJPQTKXTLYBW", image: "cert-edinburgh", evidence: "Certificate; Coursera verification page", tier: "other", inCv: true },
  { id: "R06", group: "course", title: "Equine Welfare and Management", issuer: "University of California, Davis, via Coursera", date: "30 June 2020", year: 2020,
    description: "Online non-credit course: equine physiology, behaviour and basic needs, including housing, nutrition, hygiene and disease management.", verifyUrl: "https://coursera.org/verify/XVP7Q8SCR6ZU", image: "cert-ucdavis", evidence: "Certificate; Coursera verification page", tier: "other", inCv: true },
  { id: "R07", group: "course", title: "Dairy Production and Management", issuer: "The Pennsylvania State University, via Coursera", date: "17 June 2020", year: 2020,
    description: "Online non-credit course covering dairy nutrition and disease control.", verifyUrl: "https://coursera.org/verify/F8UK6KTNY6PQ", image: "cert-pennstate", evidence: "Certificate; Coursera verification page", tier: "other", inCv: true },
  { id: "R08", group: "skills-certificate", title: "National Skill Standard Basic Course — Database Programming", issuer: "Bangladesh Technical Education Board, Dhaka", date: "Examination January 2016", year: 2016,
    description: "360-hour, six-month course; grade A+.", verifyUrl: null, image: null, evidence: "Certificate (image withheld: contains personal identifiers)", tier: "other", inCv: false },
  { id: "R09", group: "photography", title: "SunsGraphian Photography Carnival 2019 — Nominated Photographer", issuer: "SunsGraphian", date: "2 August 2019", year: 2019,
    description: "Held at Biswa Sahitta Kendra.", verifyUrl: null, image: "cert-sunsgraphian", evidence: "Certificate", tier: "other", inCv: true },
  { id: "R10", group: "photography", title: "4th International Photography Exhibition 2019", issuer: "India", date: "2019", year: 2019,
    description: "Participant.", verifyUrl: null, image: null, evidence: "Both CVs", tier: "other", inCv: false },
  { id: "R11", group: "photography", title: "Natore Photography & Art Exhibition 2019 (Season 2)", issuer: "Chilekotha Film Production", date: "25 February 2019", year: 2019,
    description: "Certificate of participation.", verifyUrl: null, image: "cert-natore", evidence: "Certificate", tier: "other", inCv: true },
];

export const recognitionGroups = [
  { id: "scholarship", title: "Scholarships" },
  { id: "presentation", title: "Research presentations" },
  { id: "participation", title: "Competitions and programmes" },
  { id: "course", title: "Professional courses" },
  { id: "skills-certificate", title: "Technical certificates" },
  { id: "photography", title: "Photography" },
] as const;
