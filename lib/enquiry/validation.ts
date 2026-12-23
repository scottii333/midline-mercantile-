import { DEFAULT_COUNTRY, dialCodeOf, isCountryCode } from "@/content/countries";
import type { EnquiryInterest } from "@/content/ui";

export const INTERESTS: readonly EnquiryInterest[] = [
  "equipment",
  "trucks",
  "gypsum",
  "glass",
  "other",
];

const LIMITS = { name: 100, company: 100, email: 254, phone: 30, message: 2000 } as const;
/** Shortest text that counts as an answer. */
const MIN = { name: 2, message: 10 } as const;
/** Digits of the number after the country code (without the trunk "0"). */
const PHONE_DIGITS = { min: 5, max: 14 } as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARACTERS = /^[\d\s()+.-]+$/;

export type Enquiry = {
  name: string;
  company: string;
  email: string;
  /** International form, "+971 501234567", or "" when the visitor left it out. */
  phone: string;
  /** True when the visitor says the number is on WhatsApp. Only set with a number. */
  isWhatsapp: boolean;
  interest: EnquiryInterest;
  message: string;
};

export type EnquiryField = "name" | "email" | "phone" | "interest" | "message";
export type EnquiryErrors = Partial<Record<EnquiryField, true>>;

/** What the visitor typed, as text. Sent back with an error so the form keeps its contents. */
export type EnquiryValues = Record<
  "name" | "company" | "email" | "phoneCountry" | "phone" | "interest" | "whatsapp" | "message",
  string
>;

export type EnquiryResult = { ok: true; value: Enquiry } | { ok: false; errors: EnquiryErrors };

function read(data: FormData, key: string, max: number): string {
  const value = data.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function readValues(data: FormData): EnquiryValues {
  return {
    name: read(data, "name", LIMITS.name),
    company: read(data, "company", LIMITS.company),
    email: read(data, "email", LIMITS.email),
    phoneCountry: read(data, "phoneCountry", 2),
    phone: read(data, "phone", LIMITS.phone),
    interest: read(data, "interest", 20),
    whatsapp: read(data, "whatsapp", 3),
    message: read(data, "message", LIMITS.message),
  };
}

/**
 * Turns what was typed into "+971 501234567". Spaces, dashes and brackets are fine and the trunk
 * "0" is dropped. Returns "" for no number and null for one that cannot be real.
 */
export function formatPhone(country: string, typed: string): string | null {
  if (!typed.trim()) return "";
  const digits = typed.replace(/\D/g, "").replace(/^0+/, "");
  const dial = dialCodeOf(isCountryCode(country) ? country : DEFAULT_COUNTRY);
  const isInRange = digits.length >= PHONE_DIGITS.min && digits.length <= PHONE_DIGITS.max;
  return dial && isInRange && PHONE_CHARACTERS.test(typed) ? `+${dial} ${digits}` : null;
}

function isInterest(value: string): value is EnquiryInterest {
  return INTERESTS.some((interest) => interest === value);
}

/**
 * Which fields are wrong. One set of rules for the browser (instant feedback while typing) and
 * the server (the check that counts).
 */
export function validateValues(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (values.name.length < MIN.name) errors.name = true;
  if (!EMAIL_PATTERN.test(values.email)) errors.email = true;
  if (formatPhone(values.phoneCountry, values.phone) === null) errors.phone = true;
  if (!isInterest(values.interest)) errors.interest = true;
  if (values.message.length < MIN.message) errors.message = true;
  return errors;
}

/** Reads and checks the quote form on the server. Never trust the browser's own checks. */
export function parseEnquiry(data: FormData): EnquiryResult {
  const values = readValues(data);
  const errors = validateValues(values);
  const phone = formatPhone(values.phoneCountry, values.phone);
  if (Object.keys(errors).length > 0 || phone === null || !isInterest(values.interest)) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      name: values.name,
      company: values.company,
      email: values.email,
      phone,
      isWhatsapp: phone !== "" && values.whatsapp === "yes",
      interest: values.interest,
      message: values.message,
    },
  };
}
