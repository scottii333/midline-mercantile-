import { describe, expect, it } from "vitest";

import { brandLines } from "@/lib/brand";

describe("brandLines", () => {
  it("puts the first word on top and the rest with the legal form below", () => {
    expect(brandLines("Midline Mercantile", "Midline Mercantile FZE")).toEqual({
      top: "Midline",
      bottom: "Mercantile · FZE",
    });
  });

  it("splits Arabic the same way", () => {
    expect(brandLines("ميدلاين التجارية", "ميدلاين التجارية FZE")).toEqual({
      top: "ميدلاين",
      bottom: "التجارية · FZE",
    });
  });

  it("has no separator when the name is one word and there is no legal form", () => {
    expect(brandLines("Midline", "Midline")).toEqual({ top: "Midline", bottom: "" });
  });
});
