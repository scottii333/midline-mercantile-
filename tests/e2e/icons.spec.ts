import { expect, test } from "@playwright/test";

/** Browsers ask for these by name; each must be a real image, never a page. */
const ICONS = [
  { path: "/favicon.ico", type: /^image\/(x-icon|vnd\.microsoft\.icon)/ },
  { path: "/icon.png", type: /^image\/png/ },
  { path: "/apple-icon.png", type: /^image\/png/ },
  { path: "/images/icon-192.png", type: /^image\/png/ },
  { path: "/images/icon-512.png", type: /^image\/png/ },
] as const;

for (const { path, type } of ICONS) {
  test(`${path} is served as an image`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toMatch(type);
  });
}

test("the page links its tab icon and its home screen icon", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="icon"][href^="/favicon.ico"]')).toHaveCount(1);
  await expect(page.locator('link[rel="icon"][href^="/icon.png"]')).toHaveCount(1);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);
});
