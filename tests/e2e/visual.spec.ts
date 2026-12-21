import { expect, test } from "@playwright/test";

import { ROUTES } from "./routes";

/**
 * Visual regression: full-page screenshots per device project.
 * Update baselines after an intended design change: `npm run test:visual:update`.
 */
for (const route of ROUTES) {
  test(`visual: ${route.name} @visual`, async ({ page }) => {
    await page.goto(route.path);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForLoadState("networkidle");
    // A full-page shot never scrolls, so lazy photos below the fold would show as empty boxes.
    // Load and decode every image first, so the baseline checks the photos too.
    await page.evaluate(async () => {
      const images = [...document.images];
      images.forEach((image) => {
        image.loading = "eager";
      });
      await Promise.all(images.map((image) => image.decode().catch(() => undefined)));
    });

    await expect(page).toHaveScreenshot(`${route.name}.png`, { fullPage: true });
  });
}
