import { describe, expect, it } from "vitest";
import { apa, bibtex, bibtexKey, ris } from "@/lib/citations";
import { publications } from "@/content/publications";

const p = publications[0];

describe("citations", () => {
  it("formats APA 7 with all five authors in order", () => {
    expect(apa(p)).toBe(
      "Sharker, M. R., Chanda, T., Hasan, J., Debnath, G. K., & Ahmed, J. (2022). COVID-19 Effect on Net Income of Rural Black Bengal Goat Farmers of Bangladesh. Malaysian Animal Husbandry Journal, 2(2), 49–53. https://doi.org/10.26480/mahj.02.2022.49.53",
    );
  });
  it("produces valid-looking BibTeX", () => {
    const b = bibtex(p);
    expect(bibtexKey(p)).toBe("sharker2022covid");
    expect(b).toMatch(/^@article\{sharker2022covid,/);
    expect(b).toContain("pages = {49--53}");
    expect(b).toContain("Hasan, Jahid");
    expect(b.trim().endsWith("}")).toBe(true);
  });
  it("produces RIS with required tags", () => {
    const r = ris(p);
    expect(r.startsWith("TY  - JOUR")).toBe(true);
    expect(r).toContain("SP  - 49");
    expect(r).toContain("EP  - 53");
    expect(r).toContain("DO  - 10.26480/mahj.02.2022.49.53");
    expect(r.trim().endsWith("ER  -")).toBe(true);
    expect(r.match(/^AU {2}- /gm)).toHaveLength(5);
  });
});
