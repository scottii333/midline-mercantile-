import { afterEach, describe, expect, it, vi } from "vitest";

import { enquiryInterest } from "@/lib/enquiry/interest-store";

afterEach(() => enquiryInterest.choose(null));

describe("enquiryInterest", () => {
  it("starts empty, on the server too", () => {
    expect(enquiryInterest.getSnapshot()).toBeNull();
    expect(enquiryInterest.getServerSnapshot()).toBeNull();
  });

  it("keeps the last choice and tells its listeners once per change", () => {
    const listener = vi.fn();
    const unsubscribe = enquiryInterest.subscribe(listener);

    enquiryInterest.choose("trucks");
    enquiryInterest.choose("trucks");
    expect(enquiryInterest.getSnapshot()).toBe("trucks");
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
    enquiryInterest.choose("glass");
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
