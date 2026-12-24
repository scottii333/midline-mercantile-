import { expect, test } from "@playwright/test";

import { ALL_ROUTES } from "./routes";

for (const { path } of ALL_ROUTES) {
  test(`every photo on ${path} loads, without the paid image optimizer`, async ({ page }) => {
    const optimizerCalls: string[] = [];
    page.on("request", (request) => {
      if (request.url().includes("/_next/image")) optimizerCalls.push(request.url());
    });
    await page.goto(path);
    const broken = await page.evaluate(async () => {
      const images = [...document.images];
      for (const image of images) image.loading = "eager";
      const results = await Promise.all(
        images.map((image) =>
          image.decode().then(
            () => null,
            () => image.currentSrc || image.src,
          ),
        ),
      );
      return results.filter(Boolean);
    });
    expect(broken).toEqual([]);
    expect(optimizerCalls).toEqual([]);
  });
}
