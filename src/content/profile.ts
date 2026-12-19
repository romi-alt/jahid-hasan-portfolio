/**
 * Core identity. Edit here; every page, the CV and structured data read from this file.
 * Evidence for each statement is recorded in private-source/audit/02-content-reconciliation.md (kept offline);
 * open questions for Jahid are listed in session-01/JAHID-CONFIRMATION-QUESTIONNAIRE.md.
 */
export const profile = {
  name: "Jahid Hasan",
  givenName: "Jahid",
  familyName: "Hasan",
  designation: "MSc Researcher",
  affiliation: "Suranaree University of Technology",
  affiliationShort: "SUT",
  school: "School of Animal Technology and Innovation, Institute of Agricultural Technology",
  location: "Nakhon Ratchasima, Thailand",
  nationality: "Bangladeshi",
  /** Public identity label. Transcriptomics (RNA-seq) rather than "genomics": no DNA-level work yet (audit AUD-020). */
  identity: "Animal Science & Transcriptomics",
  /** Hero statement and supporting line (home page). Validated against biography and research.ts. */
  heroStatement: "Exploring how environmental stress shapes gene expression in animals.",
  heroSupport:
    "MSc researcher at Suranaree University of Technology, Thailand, studying the liver transcriptome of chicks from heat-stressed breeder hens, with laboratory experience in reproductive biology.",
  /** Short biography for the home page; condensed from the biography below, adds no new claims. */
  bioShort: [
    "I trained in animal husbandry in Bangladesh, then worked as a research assistant in a reproductive biotechnology laboratory before starting an MSc in Animal Technology and Innovation at Suranaree University of Technology in February 2025.",
    "The thread through my work is how an animal’s environment — and its parents’ environment — is reflected in gene expression. My thesis uses RNA-seq to ask that question in poultry.",
  ],
  /** Documented exposure to animal breeding (coursework and training). Not a claim of breeding or quantitative-genetics expertise. */
  breedingExposure: [
    "Graduate courses in Molecular Genetic Technology for Animal Breeding and in Gene Action for Animal Breeding Technology (both graded A)",
    "Artificial-insemination training at the Central Cattle Breeding and Dairy Farm, Savar",
    "Semen collection and evaluation at the animal breeding and genetics farm of Bangladesh Agricultural University",
  ],
  lastUpdated: "December 2026",
  /** One-line positioning used in metadata and the footer. */
  tagline:
    "MSc researcher at Suranaree University of Technology working on poultry transcriptomics, gene expression and environmental stress.",
  heroIntro:
    "I study how environmental stress and reproductive biology shape gene expression in animals. My MSc thesis uses RNA-seq to ask whether heat exposure and antioxidant supplementation in breeder hens change gene expression in the liver of their offspring.",
  centralQuestion:
    "How do environmental conditions and stage of development shape gene expression, cellular responses and adaptation in animals?",
  futureDirection:
    "For doctoral work I want to follow environmental stress across tissues, developmental stages and biological systems — including, in time, the brain and the neuroendocrine regulation of stress and reproduction.",
  seekingStatement:
    "I am looking for doctoral opportunities in animal genomics, functional genomics and molecular biology, and I am open to interdisciplinary projects that connect gene regulation with physiology or neurobiology.",
  researchInterests: {
    primary: ["Transcriptomics (RNA-seq)", "Gene expression", "Environmental stress biology", "Molecular genetics", "Reproductive biology"],
    secondary: ["Animal genomics", "Functional genomics", "Bioinformatics", "Animal biotechnology", "Molecular physiology"],
    emerging: ["Neurogenomics", "Molecular neurobiology", "Neuroendocrinology", "Cellular responses to environmental stress", "Cell culture", "Developmental biology"],
  },
  /** First-person biography paragraphs (About page). */
  biography: [
    "I completed my undergraduate degree in Animal Husbandry at Patuakhali Science and Technology University in Bangladesh. My studies there gave me a foundation in animal science — particularly genetics, nutrition and poultry production — and gradually turned my interest towards understanding animal traits and responses at the molecular level.",
    "After graduating I worked as a research assistant in the Reproductive Biotechnology Laboratory at Bangladesh Agricultural University. The work was hands-on: collecting goat ovaries, trimming them from the reproductive tract, aspirating and dissecting follicles and grading them under the microscope, and collecting and evaluating semen from Black Bengal goats, alongside routine care of the sheep and goat flock. Earlier, a short internship in the artificial insemination section of the Central Cattle Breeding and Dairy Farm in Savar had introduced me to semen processing and computer-assisted sperm analysis.",
    "In February 2025 I began an MSc in Animal Technology and Innovation at Suranaree University of Technology in Thailand. My thesis examines the liver transcriptome of offspring from breeder hens that were exposed to heat stress and fed antioxidants. I work with chicken liver samples and RNA-seq data — quality control, alignment, read counting, differential expression and GO/KEGG interpretation — and I select candidate genes for qPCR validation. I have also worked on a transcriptomic study of the gonads of the climbing perch, which added histology and a non-avian species to my experience. Alongside my research I help run undergraduate molecular genetics practicals as a teaching assistant.",
    "The thread running through this work is how an animal's environment — and its parents' environment — is reflected in gene expression. I would like to pursue that question at doctoral level. I am also increasingly interested in how the same stressors act on the brain and on neuroendocrine regulation of stress and reproduction. I do not yet have laboratory experience in neuroscience or cell culture; I see these as areas I want to train in, not skills I already have.",
    "Outside academic work I enjoy nature, hiking and wildlife photography. Whenever I have free time I explore new places on foot and photograph insects, birds and landscapes.",
  ],
} as const;

export type Profile = typeof profile;
