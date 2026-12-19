import { expect, test } from "@playwright/test";
import { routes } from "../routes";

test("every internal link and asset resolves (crawl)", async ({ page, request }, info) => {
  test.skip(info.project.name !== "chromium", "crawl once");
  const seen = new Set<string>();
  const bad: string[] = [];
  for (const r of routes) {
    await page.goto(r);
    const hrefs = await page.evaluate(() => [...document.querySelectorAll<HTMLAnchorElement>("a[href]")].map((a) => a.getAttribute("href")!));
    for (const h of hrefs) {
      if (!h.startsWith("/") || seen.has(h.split("#")[0])) continue;
      const url = h.split("#")[0];
      seen.add(url);
      const res = await request.get(url);
      if (res.status() !== 200) bad.push(`${r} -> ${h} (${res.status()})`);
    }
    // same-page anchors must exist
    const anchors = await page.evaluate(() => [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].map((a) => a.getAttribute("href")!.slice(1)).filter(Boolean));
    for (const id of anchors) if ((await page.locator(`[id="${id}"]`).count()) === 0) bad.push(`${r} -> #${id} missing`);
  }
  expect(bad).toEqual([]);
  expect(seen.size).toBeGreaterThan(15);
});

test("external links are well-formed https URLs and open safely", async ({ page }, info) => {
  test.skip(info.project.name !== "chromium", "once");
  const problems: string[] = [];
  for (const r of routes) {
    await page.goto(r);
    const ext = await page.evaluate(() => [...document.querySelectorAll<HTMLAnchorElement>("a[href^='http']")].map((a) => ({ href: a.href, target: a.target, rel: a.rel })));
    for (const l of ext) {
      if (!l.href.startsWith("https://")) problems.push(`${r}: non-https ${l.href}`);
      if (l.target === "_blank" && !/noopener/.test(l.rel)) problems.push(`${r}: missing noopener ${l.href}`);
      if (/linkedin|twitter|x\.com|instagram|scholar\.google|orcid/.test(l.href)) problems.push(`${r}: unverified profile ${l.href}`);
    }
  }
  expect(problems).toEqual([]);
});
