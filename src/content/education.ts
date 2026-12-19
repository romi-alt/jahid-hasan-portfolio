import type { Course, Education } from "@/lib/content-validation";

export const education: Education[] = [
  {
    id: "msc",
    level: "graduate",
    degree: "Master of Science",
    field: "Animal Technology and Innovation",
    institution: "Suranaree University of Technology",
    location: "Nakhon Ratchasima, Thailand",
    period: "February 2025 – present",
    status: "In progress — coursework complete, thesis in progress",
    grade: "Cumulative GPA 4.00 / 4.00",
    notes: [
      "School of Animal Technology and Innovation, Institute of Agricultural Technology",
      "Thesis: Liver Transcriptome Profiling of Offspring from Antioxidant-Fed Breeder Hens Exposed to Heat Stress",
      "27 credits earned; every letter-graded course graded A; comprehensive examination passed (Satisfactory)",
      "SUT Graduate International Scholarship 2025",
    ],
  },
  {
    id: "bsc",
    level: "undergraduate",
    degree: "Bachelor of Science",
    field: "Animal Husbandry",
    institution: "Patuakhali Science and Technology University",
    location: "Bangladesh",
    period: "January 2018 – November 2023",
    status: "Completed — degree certificate dated January 2024",
    grade: "CGPA 3.751 / 4.00",
    notes: ["Faculty of Animal Science and Veterinary Medicine"],
  },
  {
    id: "hsc",
    level: "secondary",
    degree: "Higher Secondary Certificate (Science)",
    field: "Science",
    institution: "Abdul Kadir Molla City College, Narsingdi",
    location: "Bangladesh",
    period: "2017",
    status: "Dhaka Education Board",
    grade: "GPA 4.75 / 5.00",
    notes: [],
  },
  {
    id: "ssc",
    level: "secondary",
    degree: "Secondary School Certificate (Science)",
    field: "Science",
    institution: "Chalakchar High School",
    location: "Bangladesh",
    period: "2015",
    status: "Dhaka Education Board",
    grade: "GPA 5.00 / 5.00",
    notes: [],
  },
];

/** Graduate coursework, from the official SUT transcript (issued August 2026). Thai academic-year trimester labels. */
export const courseworkTermNote =
  "Terms are given as on the transcript, in Suranaree University’s academic-year labels. The academic year begins in the middle of the calendar year, so “Trimester 3, 2024” fell in 2025.";
export const graduateCoursework: Course[] = [
  { code: "IAT33 8101", title: "Experimental Designs in Animal Science Research", credits: 4, grade: "A", term: "Trimester 3, 2024" },
  { code: "IAT33 8303", title: "Molecular Genetic Technology for Animal Breeding", credits: 3, grade: "A", term: "Trimester 3, 2024" },
  { code: "IAT33 8201", title: "M.Sc. Seminar I", credits: 1, grade: "A", term: "Trimester 1, 2025" },
  { code: "IAT33 8302", title: "Gene Action for Animal Breeding Technology", credits: 3, grade: "A", term: "Trimester 1, 2025" },
  { code: "SCI09 7000", title: "Graduate Biochemistry", credits: 4, grade: "A", term: "Trimester 1, 2025" },
  { code: "IAT33 8103", title: "Research Methodology in Animal Science", credits: 3, grade: "A", term: "Trimester 2, 2025" },
  { code: "IAT34 5221", title: "Molecular Biology", credits: 4, grade: "A", term: "Trimester 2, 2025" },
  { code: "IAT33 8202", title: "M.Sc. Seminar II", credits: 1, grade: "A", term: "Trimester 3, 2025" },
  { code: "IAT34 5228", title: "Omics Technology and Systems Biology", credits: 3, grade: "A", term: "Trimester 3, 2025" },
  { code: "IAT34 5229", title: "Omics Technology and Systems Biology Laboratory", credits: 1, grade: "A", term: "Trimester 3, 2025" },
  { code: "IAT33 8902", title: "M.Sc. Thesis (Scheme A2)", credits: 6, grade: "In progress", term: "Trimesters 2–3, 2025" },
  { code: "900001", title: "Comprehensive Examination", credits: null, grade: "Satisfactory", term: "Trimester 3, 2025" },
];

export const languageTests = [
  // IELTS results are normally accepted for two years; a newer test date should be added when available (audit AUD-019).
  { test: "IELTS", date: "November 2023", overall: "7.0", bands: { listening: "8.0", reading: "7.0", speaking: "7.0", writing: "6.5" } },
];
