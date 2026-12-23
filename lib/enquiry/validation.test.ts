import { describe, expect, it } from "vitest";

import { formatPhone, parseEnquiry, validateValues } from "@/lib/enquiry/validation";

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
      value: { ...VALID, name: "Sara Khan", company: "Acme", phone: "", isWhatsapp: false },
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

  it("rejects a one-letter name and a message that is too short", () => {
    const result = parseEnquiry(form({ ...VALID, name: "S", message: "Hi" }));

    expect(result).toEqual({ ok: false, errors: { name: true, message: true } });
  });

  it("cuts over-long messages instead of passing them on", () => {
    const result = parseEnquiry(form({ ...VALID, message: "x".repeat(5000) }));

    expect(result.ok && result.value.message.length).toBe(2000);
  });

  it("joins the country code and number, and keeps the WhatsApp answer", () => {
    const result = parseEnquiry(
      form({ ...VALID, phoneCountry: "AE", phone: "050 123 4567", whatsapp: "yes" }),
    );

    expect(result.ok && result.value.phone).toBe("+971 501234567");
    expect(result.ok && result.value.isWhatsapp).toBe(true);
  });

  it("ignores the WhatsApp answer when there is no number", () => {
    const result = parseEnquiry(form({ ...VALID, whatsapp: "yes" }));

    expect(result.ok && result.value.isWhatsapp).toBe(false);
  });
});

describe("formatPhone", () => {
  it("returns an empty string for no number", () => {
    expect(formatPhone("AE", "  ")).toBe("");
  });

  it("drops the trunk zero and punctuation", () => {
    expect(formatPhone("GB", "(07911) 123-456")).toBe("+44 7911123456");
  });

  it("rejects letters, and numbers that are too short or too long", () => {
    expect(formatPhone("AE", "call me")).toBeNull();
    expect(formatPhone("AE", "1234")).toBeNull();
    expect(formatPhone("AE", "1".repeat(15))).toBeNull();
  });

  it("falls back to the default country for an unknown code", () => {
    expect(formatPhone("ZZ", "501234567")).toBe("+971 501234567");
  });
});

describe("validateValues", () => {
  const values = {
    ...VALID,
    company: "",
    phoneCountry: "AE",
    phone: "",
    whatsapp: "no",
  };

  it("has no errors for good values", () => {
    expect(validateValues(values)).toEqual({});
  });

  it("flags a bad phone number", () => {
    expect(validateValues({ ...values, phone: "12" })).toEqual({ phone: true });
  });
});
