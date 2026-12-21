import { expect, test } from "@playwright/test";

import { ROUTES } from "./routes";

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Markup checks are viewport-independent");
});

for (const route of ROUTES) {
  test.describe(`seo: ${route.name}`, () => {
    test("has title, description, canonical and lang", async ({ page }) => {
      await page.goto(route.path);

      await expect(page).toHaveTitle(/\S/);
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{50,}/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https:\/\//);
      await expect(
        page.locator('meta[property="og:title"], meta[property="og:site_name"]').first(),
      ).toBeAttached();
    });

    test("has a responsive viewport meta tag", async ({ page }) => {
      await page.goto(route.path);

      await expect(page.locator('meta[name="viewport"]')).toHaveAttribute(
        "content",
        /width=device-width/,
      );
    });

    test("JSON-LD blocks, if present, are valid JSON", async ({ page }) => {
      await page.goto(route.path);

      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      for (const block of blocks) {
        expect(() => JSON.parse(block)).not.toThrow();
      }
    });
  });
}

test("content is server-rendered (visible without JavaScript)", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  for (const route of ROUTES) {
    await page.goto(route.path);
    await expect(page.locator("h1")).toBeVisible();
  }

  await context.close();
});
