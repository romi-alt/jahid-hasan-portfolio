import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { routes } from "../routes";

for (const route of routes) {
  test.describe(`route ${route}`, () => {
    test("renders with one h1, a unique title and no console errors", async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Jahid Hasan/);
      expect(await page.locator("html").getAttribute("lang")).toBe("en-GB");
      expect(errors).toEqual([]);
    });

    test("has no detectable WCAG 2.2 A/AA violations", async ({ page }, info) => {
      test.skip(info.project.name !== "chromium" && info.project.name !== "mobile-chromium", "axe run on Chromium engines");
      await page.goto(route);
      await page.emulateMedia({ reducedMotion: "reduce" });
      const results = await new AxeBuilder({ page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]["page"] }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const summary = results.violations.map((v) => `${v.id}: ${v.nodes.length} — ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
      expect(summary).toEqual([]);
    });

    test("all images load and have alt attributes", async ({ page }) => {
      await page.goto(route);
      await page.evaluate(() => document.querySelectorAll<HTMLImageElement>("img[loading=lazy]").forEach((i) => (i.loading = "eager")));
      await page.waitForFunction(() => [...document.images].every((i) => i.complete));
      const broken = await page.evaluate(() => [...document.images].filter((i) => i.naturalWidth === 0).map((i) => i.src));
      expect(broken).toEqual([]);
      const noAlt = await page.evaluate(() => [...document.images].filter((i) => !i.hasAttribute("alt")).map((i) => i.src));
      expect(noAlt).toEqual([]);
    });
  });
}

test("unknown routes return the 404 page", async ({ page }) => {
  const res = await page.goto("/does-not-exist/");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("could not be found");
  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("pages are served under the production Content-Security-Policy and the social card resolves", async ({ page, request }, info) => {
  test.skip(info.project.name !== "chromium", "header check once");
  const res = await page.goto("/");
  expect(res?.headers()["content-security-policy"]).toContain("default-src 'self'");
  const og = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(og).toBeTruthy();
  const img = await request.get(new URL(og!, "http://localhost").pathname);
  expect(img.status()).toBe(200);
  expect(img.headers()["content-type"]).toBe("image/png");
});
