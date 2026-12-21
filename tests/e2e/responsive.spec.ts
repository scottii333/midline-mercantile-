import { expect, test } from "@playwright/test";

import { MIN_BODY_FONT_SIZE, MIN_TAP_TARGET, ALL_ROUTES, TEST_WIDTHS } from "./routes";

// Width sweeps run once, in the 320px project; other projects cover real devices.
test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-320", "Width sweep runs in mobile-320 only");
});

for (const route of ALL_ROUTES) {
  test.describe(`responsive: ${route.name}`, () => {
    for (const width of TEST_WIDTHS) {
      test(`no horizontal scroll at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(route.path);

        const overflow = await page.evaluate(() => {
          const viewport = document.documentElement.clientWidth;
          const offenders = [...document.querySelectorAll<HTMLElement>("body *")]
            .filter((el) => el.getBoundingClientRect().right > viewport + 1)
            .filter((el) => {
              // Content inside a clipping or scrolling container (marquee, swipe row) cannot scroll the page.
              for (
                let node = el.parentElement;
                node && node !== document.body;
                node = node.parentElement
              ) {
                const { overflowX } = getComputedStyle(node);
                if (overflowX !== "visible") return false;
              }
              return true;
            })
            .slice(0, 5)
            .map((el) => `${el.tagName.toLowerCase()}.${el.className}`);
          return { scrollWidth: document.documentElement.scrollWidth, viewport, offenders };
        });

        expect(overflow.offenders, "elements overflowing the viewport").toEqual([]);
        expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.viewport);
      });
    }

    // Scroll animations set transforms after hydration; an entrance that starts pushed past the
    // edge widens the page only once it runs, so this scrolls through the whole page and checks.
    test("no horizontal scroll while scrolling through at 375px", async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 800 });
      await page.goto(route.path);
      await page.waitForTimeout(1500);

      const widest = await page.evaluate(async () => {
        let max = 0;
        const end = document.documentElement.scrollHeight;
        for (let y = 0; y <= end; y += 400) {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 60));
          max = Math.max(max, document.documentElement.scrollWidth);
        }
        return { max, viewport: document.documentElement.clientWidth };
      });

      expect(widest.max, "page width while scrolling").toBeLessThanOrEqual(widest.viewport);
    });

    test("tap targets are at least 44x44px at 320px", async ({ page }) => {
      await page.goto(route.path);

      const tooSmall = await page.evaluate((min) => {
        const selector = 'a[href], button, input, select, textarea, [role="button"]';
        return [...document.querySelectorAll<HTMLElement>(selector)]
          .filter((el) => {
            const style = getComputedStyle(el);
            const isInlineTextLink = style.display === "inline" && el.closest("p, li");
            const isHidden = style.visibility === "hidden" || el.offsetParent === null;
            const box = el.getBoundingClientRect();
            const isVisuallyHidden = box.width <= 1 && box.height <= 1; // sr-only, e.g. skip link
            return !isInlineTextLink && !isHidden && !isVisuallyHidden;
          })
          .filter((el) => {
            const box = el.getBoundingClientRect();
            return box.width < min || box.height < min;
          })
          .map((el) => el.outerHTML.slice(0, 80));
      }, MIN_TAP_TARGET);

      expect(tooSmall, "interactive elements smaller than 44x44").toEqual([]);
    });

    test("body text is at least 16px", async ({ page }) => {
      await page.goto(route.path);

      const smallText = await page.evaluate((min) => {
        return [...document.querySelectorAll<HTMLElement>("p, li, dd")]
          .filter((el) => el.textContent?.trim())
          .filter((el) => parseFloat(getComputedStyle(el).fontSize) < min)
          .map((el) => el.textContent?.trim().slice(0, 40));
      }, MIN_BODY_FONT_SIZE);

      expect(smallText, "body text below 16px").toEqual([]);
    });
  });
}
