import "server-only";

import type { Enquiry } from "@/lib/enquiry/validation";

const RESEND_URL = "https://api.resend.com/emails";

export type Delivery = "sent" | "unavailable";

/** One line, no control characters: safe in an email subject. */
function oneLine(value: string): string {
  return value.replace(/[\r\n\t]+/g, " ").trim();
}

function bodyOf(enquiry: Enquiry): string {
  return [
    `Name: ${enquiry.name}`,
    `Company: ${enquiry.company || "-"}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone ? `${enquiry.phone} (WhatsApp: ${enquiry.isWhatsapp ? "yes" : "no"})` : "-"}`,
    `Interested in: ${enquiry.interest}`,
    "",
    enquiry.message,
  ].join("\n");
}

/**
 * Emails a quote request to the sales inbox through Resend.
 * Needs RESEND_API_KEY, ENQUIRY_TO and ENQUIRY_FROM in the environment (set them in Vercel).
 * Without them nothing is sent and the visitor sees an honest error, never a fake success.
 */
export async function deliverEnquiry(enquiry: Enquiry): Promise<Delivery> {
  const { RESEND_API_KEY: apiKey, ENQUIRY_TO: to, ENQUIRY_FROM: from } = process.env;
  if (!apiKey || !to || !from) return "unavailable";

  const response = await fetch(RESEND_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: enquiry.email,
      subject: `Quote request: ${oneLine(enquiry.name)} (${enquiry.interest})`,
      text: bodyOf(enquiry),
    }),
  }).catch(() => null);

  return response?.ok ? "sent" : "unavailable";
}
