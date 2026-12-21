import { describe, expect, it } from "vitest";

import { pickActiveSection } from "@/lib/active-section";

const THRESHOLD = 200;

describe("pickActiveSection", () => {
  it("returns undefined when there are no sections", () => {
    expect(pickActiveSection([], THRESHOLD, false)).toBeUndefined();
  });

  it("picks the first section before any has reached the threshold", () => {
    const sections = [
      { id: "a", top: 400 },
      { id: "b", top: 900 },
    ];

    expect(pickActiveSection(sections, THRESHOLD, false)).toBe("a");
  });

  it("picks the last section whose top has passed the threshold", () => {
    const sections = [
      { id: "a", top: -600 },
      { id: "b", top: 150 },
      { id: "c", top: 500 },
    ];

    expect(pickActiveSection(sections, THRESHOLD, false)).toBe("b");
  });

  it("picks the last section at the bottom of the page", () => {
    const sections = [
      { id: "a", top: -600 },
      { id: "b", top: 150 },
      { id: "c", top: 500 },
    ];

    expect(pickActiveSection(sections, THRESHOLD, true)).toBe("c");
  });
});
