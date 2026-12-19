import { expect, test } from "@playwright/test";
import { routes } from "../routes";

const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];

test("no horizontal overflow at any breakpoint", async ({ page }, info) => {
  test.skip(info.project.name !== "chromium", "layout checked in Chromium; other engines covered by route tests");
  test.setTimeout(240_000);
  const problems: string[] = [];
  for (const w of widths) {
    await page.setViewportSize({ width: w, height: 900 });
    for (const r of routes) {
      await page.goto(r);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (over > 0) problems.push(`${w}px ${r}: ${over}px`);
      const smallTargets = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>("#site-header button, #site-header a, #mobile-nav a, dialog button")].filter((e) => {
        const b = e.getBoundingClientRect(); return b.width > 0 && (b.width < 24 || b.height < 24);
      }).length);
      if (smallTargets) problems.push(`${w}px ${r}: ${smallTargets} header targets < 24px`);
    }
  }
  expect(problems).toEqual([]);
});
