import { createCn } from "cn/config";

/**
 * Custom `@theme` tokens from app/globals.css. Without these, `cn` reads e.g. `text-stat`
 * as a text *colour* and drops it when a real colour (`text-brand-slate`) is also present.
 * Keep in sync with the `--text-*` and `--shadow-*` tokens in globals.css.
 */
export const FONT_SIZE_TOKENS = [
  "display",
  "display-sm",
  "title",
  "wordmark",
  "figure",
  "figure-sm",
  "giant",
  "statement",
  "stat",
  "card-title",
  "lede",
  "nav",
  "utility",
  "eyebrow",
  "micro",
  "field",
  "label",
] as const;

export const SHADOW_TOKENS = ["menu", "card", "stack", "pill", "glow"] as const;

/** Merge conditional class names and resolve Tailwind conflicts (shadcn `cn`, theme-aware). */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: [...FONT_SIZE_TOKENS] }],
      shadow: [{ shadow: [...SHADOW_TOKENS] }],
    },
  },
});
