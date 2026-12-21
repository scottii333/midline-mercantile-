import { expect, test } from "@playwright/test";

import { ALL_ROUTES, SITE_MAX_WIDTH, WIDE_WIDTHS } from "./routes";

const CONTENT_SELECTOR =
  "h1, h2, h3, h4, p, a, button, img, svg, iframe, li, dt, dd, figure, figcaption, address";

// Large-screen sweeps run once, in the desktop project.
test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Max-width sweep runs in desktop only");
});

for (const route of ALL_ROUTES) {
  for (const width of WIDE_WIDTHS) {
    test(`max width: ${route.name} content stays inside ${SITE_MAX_WIDTH}px at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 1080 });
      await page.goto(route.path);

      const offenders = await page.evaluate(
        ({ selector, maxWidth }) => {
          const viewport = document.documentElement.clientWidth;
          const minLeft = (viewport - maxWidth) / 2 - 1;
          const maxRight = minLeft + maxWidth + 2;

          return [...document.querySelectorAll<HTMLElement>(selector)]
            .filter((el) => !el.closest("[data-bleed]"))
            .map((el) => {
              // What the visitor sees: the element's box cut down by every clipping ancestor.
              let { left, right } = el.getBoundingClientRect();
              const { height } = el.getBoundingClientRect();
              for (
                let node = el.parentElement;
                node && node !== document.body;
                node = node.parentElement
              ) {
                if (getComputedStyle(node).overflowX === "visible") continue;
                const box = node.getBoundingClientRect();
                left = Math.max(left, box.left);
                right = Math.min(right, box.right);
              }
              return { el, left, right, height };
            })
            .filter(({ left, right, height }) => right - left > 1 && height > 1)
            .filter(({ left, right }) => left < minLeft || right > maxRight)
            .slice(0, 5)
            .map(
              ({ el, left, right }) =>
                `${el.tagName.toLowerCase()} [${Math.round(left)}–${Math.round(right)}] ${el.outerHTML.slice(0, 70)}`,
            );
        },
        { selector: CONTENT_SELECTOR, maxWidth: SITE_MAX_WIDTH },
      );

      expect(offenders, "content outside the site container").toEqual([]);
    });
  }
}
