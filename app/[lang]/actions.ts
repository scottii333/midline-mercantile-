"use server";

import { deliverEnquiry } from "@/lib/enquiry/deliver";
import {
  parseEnquiry,
  readValues,
  type EnquiryField,
  type EnquiryValues,
} from "@/lib/enquiry/validation";

export type EnquiryState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "invalid"; errors: Partial<Record<EnquiryField, true>>; values: EnquiryValues }
  | { status: "unavailable"; values: EnquiryValues };

/** Hidden field a person never fills in; bots do. */
const HONEYPOT = "website";

export async function submitEnquiry(
  _previous: EnquiryState,
  data: FormData,
): Promise<EnquiryState> {
  // A bot "succeeds" without anything being sent.
  if (data.get(HONEYPOT)) return { status: "success" };

  const result = parseEnquiry(data);
  const values = readValues(data);
  if (!result.ok) return { status: "invalid", errors: result.errors, values };

  const delivery = await deliverEnquiry(result.value);
  return delivery === "sent" ? { status: "success" } : { status: "unavailable", values };
}
