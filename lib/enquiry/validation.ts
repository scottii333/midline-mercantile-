import type { EnquiryInterest } from "@/content/ui";

export const INTERESTS: readonly EnquiryInterest[] = [
  "equipment",
  "trucks",
  "gypsum",
  "glass",
  "other",
];

const LIMITS = { name: 100, company: 100, email: 254, phone: 40, message: 2000 } as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type Enquiry = {
  name: string;
  company: string;
  email: string;
  phone: string;
  interest: EnquiryInterest;
  message: string;
};

export type EnquiryField = "name" | "email" | "interest" | "message";

export type EnquiryResult =
  { ok: true; value: Enquiry } | { ok: false; errors: Partial<Record<EnquiryField, true>> };

function read(data: FormData, key: string, max: number): string {
  const value = data.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function isInterest(value: string): value is EnquiryInterest {
  return INTERESTS.some((interest) => interest === value);
}

/** Reads and checks the quote form on the server. Never trust the browser's own checks. */
export function parseEnquiry(data: FormData): EnquiryResult {
  const name = read(data, "name", LIMITS.name);
  const email = read(data, "email", LIMITS.email);
  const interest = read(data, "interest", 20);
  const message = read(data, "message", LIMITS.message);

  const errors: Partial<Record<EnquiryField, true>> = {};
  if (!name) errors.name = true;
  if (!EMAIL_PATTERN.test(email)) errors.email = true;
  if (!isInterest(interest)) errors.interest = true;
  if (!message) errors.message = true;
  if (!isInterest(interest) || Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    value: {
      name,
      company: read(data, "company", LIMITS.company),
      email,
      phone: read(data, "phone", LIMITS.phone),
      interest,
      message,
    },
  };
}
