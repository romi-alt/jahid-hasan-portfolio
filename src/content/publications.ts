import type { Presentation, Publication } from "@/lib/content-validation";

/**
 * Only outputs verified against the publisher/DOI and an independent index appear here.
 * Verification procedure: docs/content-management.md ("Add a publication"); evidence is kept offline in private-source/audit/.
 */
export const publications: Publication[] = [
  {
    id: "sharker2022covid",
    title: "COVID-19 Effect on Net Income of Rural Black Bengal Goat Farmers of Bangladesh",
    authors: [
      { given: "Mizanur Rahman", family: "Sharker" },
      { given: "Tanni", family: "Chanda" },
      { given: "Jahid", family: "Hasan" },
      { given: "Goutam Kumar", family: "Debnath" },
      { given: "Juned", family: "Ahmed" },
    ],
    candidateAuthorIndex: 2,
    publicationType: "journal-article",
    journal: "Malaysian Animal Husbandry Journal",
    year: 2022,
    volume: "2",
    issue: "2",
    pages: "49–53",
    doi: "10.26480/mahj.02.2022.49.53",
    issn: "2805-5500",
    publisher: "Zibeline International Publishing",
    publisherUrl: "https://mahj.org.my/",
    fullTextUrl: "https://mahj.org.my/archives/2mahj2022/2mahj2022-49-53.pdf",
    abstract: null,
    summary:
      "Surveyed 70 randomly selected Black Bengal goat farmers in rural Bangladesh and compared the costs and returns of goat rearing before and during the COVID-19 pandemic. Although meat prices rose, most cost–benefit parameters declined significantly and farmers' net income fell markedly.",
    keywords: ["COVID-19", "Black Bengal goat", "Net income", "Cost–benefit analysis", "Bangladesh"],
    category: "Livestock economics",
    relatedProject: "covid-19-black-bengal-goat-farmers",
    verificationStatus: "verified",
    verifiedOn: "2026-12-19",
    verificationSources: ["doi.org resolution to publisher PDF", "OpenAlex work record", "Candidate's original portfolio citation"],
  },
];

export const presentations: Presentation[] = [
  {
    id: "tsb2026-oral",
    title: null,
    format: "Oral presentation",
    event: "The 38th Annual Meeting of the Thai Society for Biotechnology and International Conference (TSB2026)",
    organiser: "Department of Biotechnology, Faculty of Technology, Khon Kaen University",
    location: "Khon Kaen, Thailand",
    date: "23–24 November 2026",
    year: 2026,
    eventUrl: "https://tsb2026.kku.ac.th/",
    note: null,
  },
];
