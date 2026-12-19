import { loadDenylist } from "../../scripts/privacy-check/scan.mjs";
import { describe, expect, it } from "vitest";
import { validateContent, projects, publications, recognition, education, graduateCoursework } from "@/content";
import { profile } from "@/content/profile";
import { contact } from "@/content/contact";

describe("content", () => {
  it("passes schema and cross-reference validation", () => {
    expect(validateContent()).toBe(true);
  });

  it("lists only the verified journal article, with Jahid Hasan as third (not first) author", () => {
    expect(publications).toHaveLength(1);
    const p = publications[0];
    expect(p.doi).toBe("10.26480/mahj.02.2022.49.53");
    expect(p.candidateAuthorIndex).toBe(2);
    expect(p.authors.map((a) => a.family)).toEqual(["Sharker", "Chanda", "Hasan", "Debnath", "Ahmed"]);
    expect(p.category).not.toMatch(/genom/i);
  });

  it("does not describe the MSc as completed", () => {
    const msc = education.find((e) => e.id === "msc")!;
    expect(msc.status).toMatch(/in progress/i);
    expect(msc.field).toBe("Animal Technology and Innovation");
    expect(graduateCoursework.find((c) => c.title.includes("Thesis"))?.grade).toBe("In progress");
  });

  it("keeps unpublished projects free of findings", () => {
    for (const p of projects.filter((x) => x.status !== "published")) expect(p.approvedFindings).toEqual([]);
  });

  it("does not claim the unverified imaGen championship", () => {
    const text = JSON.stringify({ recognition, projects, profile });
    expect(text).not.toMatch(/champion/i);
  });

  it("contains no private identifiers", () => {
    const text = JSON.stringify({ projects, publications, recognition, education, profile, contact });
    // Exact identifiers live only in the private, never-committed denylist; generic patterns run everywhere.
    for (const s of loadDenylist()) expect(text).not.toContain(s);
    expect(text).not.toMatch(/(?:\+?880[\s-]?|\b)01[3-9]\d{2}[\s-]?\d{6}\b/);
    expect(text).not.toMatch(/date of birth|student id/i);
  });

  it("does not use proficiency percentages", () => {
    expect(JSON.stringify(projects)).not.toMatch(/\d+\s?%/);
  });
});
