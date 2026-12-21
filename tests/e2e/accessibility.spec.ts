import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { ALL_ROUTES } from "./routes";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

for (const route of ALL_ROUTES) {
  test.describe(`a11y: ${route.name}`, () => {
    test("has no axe violations (WCAG 2.2 AA)", async ({ page }) => {
      await page.goto(route.path);

      // No third-party embeds on this site.
      const results = await new AxeBuilder({ page })
        .withTags(WCAG_TAGS)

        .analyze();
      const summary = results.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.help}`);

      expect(summary).toEqual([]);
    });

    test("has one h1 and no skipped heading levels", async ({ page }) => {
      await page.goto(route.path);

      const levels = await page
        .locator("h1, h2, h3, h4, h5, h6")
        .evaluateAll((els) => els.map((el) => Number(el.tagName[1])));

      expect(levels.filter((level) => level === 1)).toHaveLength(1);
      expect(levels[0]).toBe(1);
      levels.slice(1).forEach((level, i) => {
        expect(
          level - levels[i],
          `heading jumps from h${levels[i]} to h${level}`,
        ).toBeLessThanOrEqual(1);
      });
    });

    test("every iframe has a title", async ({ page }) => {
      await page.goto(route.path);

      await expect(page.locator("iframe:not([title])")).toHaveCount(0);
    });

    test("every image has an alt attribute", async ({ page }) => {
      await page.goto(route.path);

      await expect(page.locator("img:not([alt])")).toHaveCount(0);
    });

    test("has no dead '#' links", async ({ page }) => {
      await page.goto(route.path);

      await expect(page.locator('a[href="#"], a:not([href])')).toHaveCount(0);
    });
  });
}
