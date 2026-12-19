import type { SkillGroup } from "@/lib/content-validation";

/**
 * Competencies are grouped by documented experience. `evidence` holds project slugs, experience ids,
 * or coursework codes, so visitors can see where each skill was used. No proficiency percentages.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "molecular",
    title: "Molecular biology",
    description: "Wet-lab techniques used in thesis research and in teaching undergraduate practicals.",
    items: [
      { name: "RNA extraction", evidence: ["poultry-liver-transcriptome-heat-stress", "climbing-perch-gonad-transcriptomics"] },
      { name: "RNA quality and quantity assessment", evidence: ["poultry-liver-transcriptome-heat-stress"] },
      { name: "DNA extraction", evidence: ["E03"] },
      { name: "cDNA synthesis", evidence: ["poultry-liver-transcriptome-heat-stress"] },
      { name: "PCR and RT-qPCR", evidence: ["poultry-liver-transcriptome-heat-stress"] },
      { name: "Agarose gel electrophoresis", evidence: ["E01"] },
    ],
  },
  {
    id: "bioinformatics",
    title: "Bioinformatics",
    description: "A command-line RNA-seq workflow from raw reads to gene-level counts and functional interpretation.",
    items: [
      { name: "Read quality control — FastQC, MultiQC", evidence: ["poultry-liver-transcriptome-heat-stress"] },
      { name: "Alignment — HISAT2", evidence: ["poultry-liver-transcriptome-heat-stress"] },
      { name: "Alignment file processing — SAMtools", evidence: ["poultry-liver-transcriptome-heat-stress"] },
      { name: "Read counting — featureCounts", evidence: ["poultry-liver-transcriptome-heat-stress"] },
      { name: "Differential gene expression", evidence: ["poultry-liver-transcriptome-heat-stress", "climbing-perch-gonad-transcriptomics"] },
      { name: "Gene Ontology and KEGG enrichment", evidence: ["poultry-liver-transcriptome-heat-stress", "climbing-perch-gonad-transcriptomics"] },
    ],
  },
  {
    id: "data",
    title: "Data analysis and design",
    description: "Statistical and design training from graduate coursework, applied in research.",
    items: [
      { name: "R for expression analysis", evidence: ["poultry-liver-transcriptome-heat-stress"] },
      { name: "Experimental design in animal science", evidence: ["IAT33 8101"] },
      { name: "Research methodology", evidence: ["IAT33 8103"] },
      { name: "Omics and systems biology", evidence: ["IAT34 5228", "IAT34 5229"] },
      { name: "Survey data and cost–benefit analysis", evidence: ["covid-19-black-bengal-goat-farmers"] },
    ],
  },
  {
    id: "reproductive",
    title: "Reproductive biology",
    description: "Hands-on work with reproductive tissue, gametes and animals.",
    items: [
      { name: "Gonadal sampling and histology", evidence: ["climbing-perch-gonad-transcriptomics"] },
      { name: "Ovary collection, follicle aspiration and grading", evidence: ["goat-reproductive-biotechnology"] },
      { name: "Light microscopy", evidence: ["goat-reproductive-biotechnology", "climbing-perch-gonad-transcriptomics"] },
      { name: "Semen collection, evaluation and preservation", evidence: ["goat-reproductive-biotechnology", "E05"] },
      { name: "Computer-assisted sperm analysis (CASA)", evidence: ["E05"] },
      { name: "Sheep and goat management", evidence: ["goat-reproductive-biotechnology"] },
    ],
  },
  {
    id: "professional",
    title: "Teaching and professional",
    description: "Communication, mentoring and project skills.",
    items: [
      { name: "Laboratory teaching", evidence: ["E03"] },
      { name: "Youth mentoring and team guidance", evidence: ["E06"] },
      { name: "Project management and grant-proposal writing", evidence: ["E06"] },
      { name: "Scientific seminars and presentations", evidence: ["IAT33 8201", "IAT33 8202", "tsb2026-oral"] },
    ],
  },
];
