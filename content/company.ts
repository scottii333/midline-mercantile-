import type { Localized } from "@/content/types";

/**
 * Company facts. Provided by the owner (from the reference site): the four activities, the five
 * suppliers, 13+ projects and 35 colleagues.
 *
 * TODO(confirm): years in business or founding year (the reference says both "8 years" and
 * "8 decades"), address, phone, WhatsApp, email, opening hours, trade licence, certifications,
 * client names and leadership. None of these are published until the owner confirms them.
 */
export const COMPANY = {
  name: { en: "Midline Mercantile", ar: "ميدلاين التجارية" } satisfies Localized<string>,
  /** Legal form as printed on the owner's logo. TODO(confirm): the free zone and the licence number. */
  legalName: {
    en: "Midline Mercantile FZE",
    ar: "ميدلاين التجارية FZE",
  } satisfies Localized<string>,
  /** The sister company's own website (name and address from its site). */
  group: {
    name: { en: "Midline Investment", ar: "ميدلاين للاستثمار" } satisfies Localized<string>,
    url: "https://midline-investment.com",
  },
  /**
   * Where visitors write when the form cannot send. TODO(confirm): the owner has not given the
   * address yet; the error dialog leaves the email out while this is undefined.
   */
  enquiryEmail: undefined as string | undefined,
  /** Supplier makers, shown as plain names. Never their logos (trademarks). */
  suppliers: ["Zoomlion", "XCMG", "Sinotruk", "Jingxin Machinery", "East Glass Machinery"],
  figures: { activities: 4, suppliers: 5, projects: 13, colleagues: 35 },
} as const;
