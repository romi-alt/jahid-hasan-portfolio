import { expect, test } from "@playwright/test";
import path from "node:path";
// Shared with `npm run check:privacy`. Exact identifiers come from the private, never-committed denylist.
import { scan } from "../../scripts/privacy-check/scan.mjs";

test("production output contains no private identifiers or private files", async ({}, info) => {
  test.skip(info.project.name !== "chromium", "filesystem check once");
  const { files, hits, denylistSize } = scan(path.join(process.cwd(), "out"));
  if (!denylistSize) info.annotations.push({ type: "warning", description: "private denylist absent: generic rules only" });
  expect(hits).toEqual([]);
  expect(files.some((f: string) => f.endsWith("jahid-hasan-academic-cv.pdf"))).toBe(true);
});
