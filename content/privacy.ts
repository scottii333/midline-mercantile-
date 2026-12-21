import type { Localized } from "@/content/types";

/**
 * TODO(confirm): legal review. This is a plain summary of what the quote form does, not legal
 * advice. The Arabic text also needs review by UAE counsel before it is indexed.
 */
export const PRIVACY: Localized<{
  title: string;
  description: string;
  heading: string;
  sections: { title: string; text: string }[];
}> = {
  en: {
    title: "Privacy",
    description:
      "How Midline Mercantile uses the details you send through its quote form: what we collect, why, and who receives it.",
    heading: "Privacy",
    sections: [
      {
        title: "What we collect",
        text: "Only what you type in the quote form: name, company, email, phone, interest and message.",
      },
      {
        title: "Why",
        text: "To reply to your request and prepare a quote. We do not use it for anything else.",
      },
      {
        title: "Who receives it",
        text: "Our team, by email. We do not sell your details.",
      },
      {
        title: "Cookies and tracking",
        text: "This site sets no cookies and runs no analytics.",
      },
    ],
  },
  ar: {
    title: "الخصوصية",
    description:
      "كيف تستخدم ميدلاين التجارية البيانات التي ترسلها عبر نموذج عرض السعر: ما نجمعه ولماذا ومن يستلمه.",
    heading: "الخصوصية",
    sections: [
      {
        title: "ما الذي نجمعه",
        text: "فقط ما تكتبه في نموذج عرض السعر: الاسم والشركة والبريد والهاتف والاهتمام والرسالة.",
      },
      {
        title: "لماذا",
        text: "للرد على طلبك وإعداد عرض السعر. ولا نستخدمها لأي غرض آخر.",
      },
      {
        title: "من يستلمها",
        text: "فريقنا عبر البريد الإلكتروني. ولا نبيع بياناتك.",
      },
      {
        title: "ملفات الارتباط والتتبع",
        text: "لا يضع هذا الموقع ملفات ارتباط ولا يستخدم أدوات تحليل.",
      },
    ],
  },
};
