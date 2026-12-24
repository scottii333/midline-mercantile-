import { expect, test } from "@playwright/test";

/** Each activity links to the quote form with itself already chosen, in both languages. */
const CASES = [
  { path: "/", link: /Get a quote\s*: Truck trading/, field: "Interested in", chosen: "Trucks" },
  { path: "/ar", link: /اطلب عرض سعر\s*: تجارة الشاحنات/, field: "مهتم بـ", chosen: "الشاحنات" },
] as const;

for (const { path, link, field, chosen } of CASES) {
  test(`quote link on ${path} opens the form with its activity chosen`, async ({ page }) => {
    await page.goto(path);
    await page.getByRole("link", { name: link }).click();

    await expect(page).toHaveURL(/#contact$/);
    await expect(page.getByRole("combobox", { name: field })).toContainText(chosen);
    await expect(page.locator("#contact-title")).toBeInViewport();
  });
}

test("a focused quote link is never covered by another activity panel", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Panels only stack on a large screen");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const links = page.locator("#activities a");
  await expect(links).toHaveCount(4);

  /** Forward through the panels, then back, where the stacked ones would hide the focus. */
  for (const { index, key } of [
    { index: 1, key: "Tab" },
    { index: 2, key: "Tab" },
    { index: 3, key: "Tab" },
    { index: 2, key: "Shift+Tab" },
    { index: 1, key: "Shift+Tab" },
    { index: 0, key: "Shift+Tab" },
  ]) {
    if (index === 1 && key === "Tab") await links.first().focus();
    await page.keyboard.press(key);
    await expect(links.nth(index)).toBeFocused();
    await expect
      .poll(() =>
        links.nth(index).evaluate((link) => {
          const box = link.getBoundingClientRect();
          const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
          return link.contains(hit);
        }),
      )
      .toBe(true);
  }
});
