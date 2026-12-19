import { expect, test } from "@playwright/test";

test.describe("navigation", () => {
  test("header navigation, active state, back and forward", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop header");
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    await nav.getByRole("link", { name: "Research" }).click();
    await expect(page).toHaveURL(/\/research\/$/);
    await expect(nav.getByRole("link", { name: "Research" })).toHaveAttribute("aria-current", "page");
    await nav.getByRole("link", { name: "Publications" }).click();
    await expect(page).toHaveURL(/\/publications\/$/);
    await page.goBack();
    await expect(page).toHaveURL(/\/research\/$/);
    await page.goForward();
    await expect(page).toHaveURL(/\/publications\/$/);
    await page.reload();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Publications and presentations");
  });

  test("footer links reach secondary pages", async ({ page }) => {
    await page.goto("/");
    const footer = page.getByRole("navigation", { name: "Footer" });
    for (const [label, path] of [["Education", "/education/"], ["Recognition", "/recognition/"], ["Photography", "/photography/"], ["Academic CV", "/cv/"]]) {
      await footer.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`), { timeout: 10_000 }); // several sequential navigations; slow under parallel load
    }
  });

  test("skip link moves focus to main content", async ({ page, isMobile, browserName }) => {
    test.skip(isMobile || browserName === "webkit", "WebKit does not tab to links by default");
    await page.goto("/about/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });
});

test.describe("mobile menu", () => {
  test.use({ viewport: { width: 375, height: 760 } });
  test("opens, traps focus, closes with Escape and on navigation", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.click();
    const menu = page.getByRole("navigation", { name: "Mobile" });
    await expect(menu).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
    await page.getByRole("button", { name: "Open menu" }).click();
    await menu.getByRole("link", { name: "Experience" }).click();
    await expect(page).toHaveURL(/\/experience\/$/);
    await expect(menu).toBeHidden();
  });
});

test.describe("publications", () => {
  test("DOI, citation downloads and copy citation", async ({ page, request, browserName, context }) => {
    await page.goto("/publications/");
    const doi = page.getByRole("link", { name: "DOI", exact: true });
    await expect(doi).toHaveAttribute("href", "https://doi.org/10.26480/mahj.02.2022.49.53");
    await expect(page.locator("strong", { hasText: "Jahid Hasan" })).toHaveCount(1);

    const bib = await request.get("/citations/sharker2022covid.bib");
    expect(bib.status()).toBe(200);
    expect(await bib.text()).toContain("@article{sharker2022covid");
    const ris = await request.get("/citations/sharker2022covid.ris");
    expect(await ris.text()).toContain("TY  - JOUR");

    const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: "BibTeX" }).click()]);
    expect(download.suggestedFilename()).toBe("sharker2022covid.bib");

    test.skip(browserName !== "chromium", "clipboard permissions are Chromium-only in Playwright");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.getByRole("button", { name: "Copy citation (APA)" }).click();
    await expect(page.getByRole("button", { name: "Citation copied" })).toBeVisible();
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    expect(clip).toContain("Sharker, M. R., Chanda, T., Hasan, J.");
  });
});

test.describe("contact and CV", () => {
  test("email link, copy email and CV download", async ({ page, request, browserName, context }) => {
    await page.goto("/contact/");
    await expect(page.getByRole("link", { name: "Write an email" })).toHaveAttribute("href", "mailto:jahidhasanpstu44@gmail.com");
    const cv = await request.get("/documents/jahid-hasan-academic-cv.pdf");
    expect(cv.status()).toBe(200);
    expect(cv.headers()["content-type"]).toContain("pdf");
    expect((await cv.body()).subarray(0, 5).toString()).toBe("%PDF-");
    test.skip(browserName !== "chromium", "clipboard permissions are Chromium-only in Playwright");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.getByRole("button", { name: "Copy address" }).click();
    await expect(page.getByRole("button", { name: "Address copied" })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("jahidhasanpstu44@gmail.com");
  });
});

test.describe("gallery lightbox", () => {
  test("opens, navigates with keys and buttons, zooms, closes with Escape and restores focus", async ({ page }) => {
    await page.goto("/photography/");
    const first = page.getByRole("button", { name: /^Open image 1 of/ }).first();
    await first.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(/^1 \//)).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByText(/^2 \//)).toBeVisible();
    await dialog.getByRole("button", { name: "Previous image" }).click();
    await expect(dialog.getByText(/^1 \//)).toBeVisible();
    await page.keyboard.press("ArrowLeft");
    await expect(dialog.getByText(/^1 \//)).not.toBeVisible();
    await dialog.getByRole("button", { name: "Zoom in" }).click();
    await expect(dialog.getByRole("button", { name: "Zoom out" })).toHaveAttribute("aria-pressed", "true");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(first).toBeFocused();
  });

  test("touch swipe advances on mobile", async ({ page, isMobile }) => {
    test.skip(!isMobile, "touch only");
    await page.goto("/experience/");
    // Session 01: experience galleries are collapsed in a <details> disclosure; open the first one.
    await page.locator("details > summary").first().click();
    await page.getByRole("button", { name: /^Open image 1 of/ }).first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByText(/^1 \//)).toBeVisible();
    await dialog.locator("img").dispatchEvent("touchstart", { touches: [{ identifier: 1, clientX: 300, clientY: 300 }] });
    await dialog.locator("img").dispatchEvent("touchend", { changedTouches: [{ identifier: 1, clientX: 100, clientY: 300 }] });
    await expect(dialog.getByText(/^2 \//)).toBeVisible();
  });
});

test("reduced motion disables entrance animations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const dur = await page.locator("h1").evaluate((el) => getComputedStyle(el).animationDuration);
  expect(parseFloat(dur)).toBeLessThan(0.01);
});
