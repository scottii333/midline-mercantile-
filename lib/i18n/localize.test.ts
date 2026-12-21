import { describe, expect, it } from "vitest";

import { inLocale } from "@/lib/i18n/localize";

const sector = { id: "aviation", name: "Aviation", summary: "Charter.", ar: { name: "الطيران" } };

describe("inLocale", () => {
  it("returns the English item without its translations", () => {
    expect(inLocale(sector, "en")).toEqual({
      id: "aviation",
      name: "Aviation",
      summary: "Charter.",
    });
  });

  it("lays the Arabic fields over the English ones and keeps the rest", () => {
    expect(inLocale(sector, "ar")).toEqual({
      id: "aviation",
      name: "الطيران",
      summary: "Charter.",
    });
  });
});
