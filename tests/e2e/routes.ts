/** Every public route. Add new pages here so all UI, a11y, SEO and visual tests cover them. */
export const ROUTES = [
  { path: "/", name: "home" },
  { path: "/privacy", name: "privacy" },
] as const;

/**
 * The same pages in Arabic (right-to-left). Layout, a11y and max-width checks run on both
 * languages; SEO and visual baselines stay English until the Arabic is reviewed and indexed.
 */
export const ARABIC_ROUTES = ROUTES.map((route) => ({
  path: route.path === "/" ? "/ar" : `/ar${route.path}`,
  name: `ar-${route.name}`,
}));

/** Every page in every language, for checks that apply to both. */
export const ALL_ROUTES = [...ROUTES, ...ARABIC_ROUTES];

/** Widths every page must render correctly at, with no horizontal scroll. */
export const TEST_WIDTHS = [320, 375, 414, 768, 1024, 1280, 1440] as const;

/** Minimum touch target size in px (Apple HIG / Material, stricter than WCAG 2.5.8). */
export const MIN_TAP_TARGET = 44;

/** Minimum body text size in px. */
export const MIN_BODY_FONT_SIZE = 16;

/** Site content width in px (`--container-site`). Only `data-bleed` backgrounds may go wider. */
export const SITE_MAX_WIDTH = 1400;

/** Large-screen widths where content must stay inside the site container. */
export const WIDE_WIDTHS = [1920, 2560] as const;
