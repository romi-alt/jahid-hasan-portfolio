/**
 * Contact configuration. `primaryEmail` is used for every mailto link and the copy button.
 * Only profiles whose ownership is supported by the candidate's own documents are listed.
 * Evidence and excluded links: private-source/audit/02-content-reconciliation.md (kept offline, never published).
 */
export const contact = {
  primaryEmail: "jahidhasanpstu44@gmail.com",
  /** Listed on the original portfolio; university student address. Not shown publicly by default. */
  institutionalEmail: "ug17052044@ansvm.pstu.ac.bd",
  showInstitutionalEmail: false,
  profiles: [
    {
      id: "researchgate",
      label: "ResearchGate",
      href: "https://www.researchgate.net/profile/Jahid-Hasan-64",
      note: "Linked from the candidate's own portfolio",
      academic: true,
    },
    {
      id: "flickr",
      label: "Flickr",
      href: "https://www.flickr.com/people/196272476@N04/",
      note: "Photography profile linked from the candidate's own portfolio",
      academic: false,
    },
  ],
  availability:
    "I welcome conversations about doctoral positions and research collaboration.",
} as const;
