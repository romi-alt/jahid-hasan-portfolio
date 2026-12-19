/**
 * Research framework: the conceptual figure on the home page and /research/.
 * It shows how the projects connect; it is not data. Each node names its status honestly, and every project
 * slug is checked at build time (validateContent in ./index.ts).
 */
export type FrameworkNode = {
  id: string;
  title: string;
  kind: "Current research" | "Documented experience" | "Emerging interest";
  icon: "environment" | "expression" | "reproduction" | "neuro";
  text: string;
  projects: string[]; // research.ts slugs
  link?: string; // used when there are no projects
};

export const frameworkCaption =
  "How my work connects: environmental and maternal conditions act on gene expression, which shapes reproductive and physiological outcomes. The dashed box is a direction for doctoral training, not work I have done.";

export const frameworkNodes: FrameworkNode[] = [
  {
    id: "environment",
    title: "Environmental and maternal conditions",
    kind: "Current research",
    icon: "environment",
    text: "Heat stress and antioxidant supplementation in breeder hens, studied through their effect on the next generation.",
    projects: ["poultry-liver-transcriptome-heat-stress"],
  },
  {
    id: "expression",
    title: "Gene expression and regulation",
    kind: "Current research",
    icon: "expression",
    text: "RNA-seq workflows from read quality control and alignment to differential expression and GO/KEGG interpretation, with qPCR validation, in chicken liver and fish gonads.",
    projects: ["poultry-liver-transcriptome-heat-stress", "climbing-perch-gonad-transcriptomics"],
  },
  {
    id: "reproduction",
    title: "Reproductive biology and physiology",
    kind: "Documented experience",
    icon: "reproduction",
    text: "Laboratory work with ovaries, follicles and semen in goats and cattle, and gonadal histology in fish: the physiological context for my molecular work.",
    projects: ["climbing-perch-gonad-transcriptomics", "goat-reproductive-biotechnology"],
  },
  {
    id: "neuro",
    title: "Neuroendocrine and cellular regulation",
    kind: "Emerging interest",
    icon: "neuro",
    text: "Extending questions about environmental stress to neuroendocrine regulation, brain gene expression and cell-based models. I have not yet worked in these areas.",
    projects: [],
    link: "/about/#direction",
  },
];
