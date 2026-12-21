import { describe, expect, it } from "vitest";

import { COMPANY } from "@/content/company";
import { ABOUT, ACTIVITIES, HERO, HOME_META, SUPPLIERS, SUSTAINABILITY, WHY } from "@/content/home";
import { PHOTOS } from "@/content/media";
import { PRIVACY } from "@/content/privacy";
import { CONTACT, UI } from "@/content/ui";

/** Words and patterns the copy rules (AGENTS.md section 10) ban. */
const BANNED = [
  /\bleverage\b/i,
  /\bsynergy\b/i,
  /\bunlock\b/i,
  /\bempower/i,
  /\bseamless/i,
  /cutting-edge/i,
  /world-class/i,
  /innovative solutions/i,
  /tailored solutions/i,
  /fast-paced/i,
  /—/,
];

/** Every English string in a content tree, so one test can check all copy. */
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

/** The keys of a tree, so English and Arabic can be compared. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)]));
  }
  return typeof value;
}

const COPY = { HERO, ACTIVITIES, SUSTAINABILITY, SUPPLIERS, WHY, ABOUT, CONTACT, UI, PRIVACY };

describe("content", () => {
  it.each(Object.entries(COPY))("%s has the same structure in English and Arabic", (_, copy) => {
    expect(shape(copy.ar)).toEqual(shape(copy.en));
  });

  it("has no empty string in either language", () => {
    for (const copy of Object.values(COPY)) {
      for (const text of [...strings(copy.en), ...strings(copy.ar)]) {
        expect(text.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("uses none of the banned filler words in English", () => {
    const english = Object.values(COPY).flatMap((copy) => strings(copy.en));
    for (const text of english) {
      for (const pattern of BANNED) expect(text).not.toMatch(pattern);
    }
  });

  it("keeps headlines short (at most 9 words)", () => {
    const headlines = [
      HERO.en.title,
      ACTIVITIES.en.title,
      SUPPLIERS.en.title,
      WHY.en.title,
      ABOUT.en.title,
      CONTACT.en.title,
    ];
    for (const headline of headlines) {
      expect(headline.split(" ").length).toBeLessThanOrEqual(9);
    }
  });

  it("keeps page titles at 50-60 characters and descriptions at 140-160", () => {
    expect(HOME_META.en.title.length).toBeGreaterThanOrEqual(50);
    expect(HOME_META.en.title.length).toBeLessThanOrEqual(60);
    expect(HOME_META.en.description.length).toBeGreaterThanOrEqual(140);
    expect(HOME_META.en.description.length).toBeLessThanOrEqual(160);
  });

  it("lists four activities and five suppliers", () => {
    expect(ACTIVITIES.en.items).toHaveLength(COMPANY.figures.activities);
    expect(COMPANY.suppliers).toHaveLength(COMPANY.figures.suppliers);
  });

  it("describes every photo in both languages", () => {
    for (const photo of Object.values(PHOTOS)) {
      expect(photo.alt.en.length).toBeGreaterThan(10);
      expect(photo.alt.ar.length).toBeGreaterThan(10);
    }
  });
});
