import { expect, test } from "@playwright/test";

/** The menu for small screens, in both languages. */
const CASES = [
  { path: "/", open: "Open menu", close: "Close menu", link: "Suppliers" },
  { path: "/ar", open: "فتح القائمة", close: "إغلاق القائمة", link: "المورّدون" },
] as const;

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name === "desktop", "The menu button only shows on small screens");
});

for (const { path, open, close, link } of CASES) {
  test(`menu on ${path} opens, closes and gives focus back`, async ({ page }) => {
    await page.goto(path);
    const opener = page.getByRole("button", { name: open });
    const menu = page.locator("#mobile-menu");

    // A key press before the page's scripts have loaded does nothing, so press until it opens.
    await expect(async () => {
      await opener.press("Enter", { timeout: 500 });
      await expect(menu).toBeVisible({ timeout: 500 });
    }).toPass({ timeout: 10_000 });
    await expect(page.getByRole("button", { name: close })).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(opener).toBeFocused();

    await opener.click();
    await page.getByRole("button", { name: close }).click();
    await expect(menu).toBeHidden();
  });

  test(`menu on ${path} goes to a section and closes`, async ({ page }) => {
    await page.goto(path);
    await page.getByRole("button", { name: open }).click();
    await page.locator("#mobile-menu").getByRole("link", { name: link }).click();

    await expect(page.locator("#mobile-menu")).toBeHidden();
    await expect(page).toHaveURL(/#suppliers$/);
    await expect(page.locator("#suppliers-title")).toBeInViewport();
  });
}
