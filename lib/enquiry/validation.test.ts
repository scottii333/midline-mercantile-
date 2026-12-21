import { describe, expect, it } from "vitest";

import { parseEnquiry } from "@/lib/enquiry/validation";

function form(fields: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

const VALID = {
  name: "Sara Khan",
  email: "sara@example.com",
  interest: "trucks",
  message: "Ten dump trucks for a road project.",
};

describe("parseEnquiry", () => {
  it("accepts a complete request and trims it", () => {
    const result = parseEnquiry(form({ ...VALID, name: "  Sara Khan  ", company: "Acme" }));

    expect(result).toEqual({
      ok: true,
      value: { ...VALID, name: "Sara Khan", company: "Acme", phone: "" },
    });
  });

  it("flags every missing required field", () => {
    const result = parseEnquiry(form({}));

    expect(result).toEqual({
      ok: false,
      errors: { name: true, email: true, interest: true, message: true },
    });
  });

  it("rejects an invalid email", () => {
    const result = parseEnquiry(form({ ...VALID, email: "not-an-email" }));

    expect(result).toEqual({ ok: false, errors: { email: true } });
  });

  it("rejects an interest that is not on the list", () => {
    const result = parseEnquiry(form({ ...VALID, interest: "weapons" }));

    expect(result).toEqual({ ok: false, errors: { interest: true } });
  });

  it("cuts over-long messages instead of passing them on", () => {
    const result = parseEnquiry(form({ ...VALID, message: "x".repeat(5000) }));

    expect(result.ok && result.value.message.length).toBe(2000);
  });
});
