import type { Localized } from "@/content/types";

export type SectionId = "activities" | "suppliers" | "why" | "about" | "contact";

export type NavLink = { id: SectionId; label: string };

/** Interface text shared by the header, footer and form. */
export const UI: Localized<{
  skipToContent: string;
  nav: NavLink[];
  navLabel: string;
  quote: string;
  openMenu: string;
  closeMenu: string;
  languageLabel: string;
  footerNavLabel: string;
  footerLanguageLabel: string;
  privacy: string;
  home: string;
  rights: string;
  notFoundTitle: string;
  notFoundLine: string;
  errorTitle: string;
  errorLine: string;
  retry: string;
  newTab: string;
}> = {
  en: {
    skipToContent: "Skip to content",
    nav: [
      { id: "activities", label: "Activities" },
      { id: "suppliers", label: "Suppliers" },
      { id: "why", label: "Why us" },
      { id: "about", label: "About" },
    ],
    navLabel: "Main",
    quote: "Get a quote",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageLabel: "Language",
    footerNavLabel: "Footer",
    footerLanguageLabel: "Site language",
    privacy: "Privacy",
    home: "Back to home",
    rights: "All rights reserved.",
    notFoundTitle: "Page not found",
    notFoundLine: "That page does not exist.",
    errorTitle: "Something went wrong",
    errorLine: "Please try again.",
    retry: "Try again",
    newTab: "opens in a new tab",
  },
  ar: {
    skipToContent: "تخطَّ إلى المحتوى",
    nav: [
      { id: "activities", label: "الأنشطة" },
      { id: "suppliers", label: "المورّدون" },
      { id: "why", label: "لماذا نحن" },
      { id: "about", label: "من نحن" },
    ],
    navLabel: "الرئيسية",
    quote: "اطلب عرض سعر",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    languageLabel: "اللغة",
    footerNavLabel: "التذييل",
    footerLanguageLabel: "لغة الموقع",
    privacy: "الخصوصية",
    home: "العودة إلى الرئيسية",
    rights: "جميع الحقوق محفوظة.",
    notFoundTitle: "الصفحة غير موجودة",
    notFoundLine: "هذه الصفحة غير موجودة.",
    errorTitle: "حدث خطأ ما",
    errorLine: "يُرجى المحاولة مرة أخرى.",
    retry: "أعد المحاولة",
    newTab: "يفتح في تبويب جديد",
  },
};

export type EnquiryInterest = "equipment" | "trucks" | "gypsum" | "glass" | "other";

/** The quote form. Field names are shared with `lib/enquiry/validation.ts`. */
export const CONTACT: Localized<{
  eyebrow: string;
  title: string;
  lede: string;
  fields: {
    name: string;
    company: string;
    email: string;
    phone: string;
    interest: string;
    message: string;
  };
  interests: Record<EnquiryInterest, string>;
  choose: string;
  optional: string;
  submit: string;
  sending: string;
  success: string;
  errors: {
    name: string;
    email: string;
    phone: string;
    message: string;
    interest: string;
  };
  phoneField: { country: string; search: string; empty: string; placeholder: string };
  whatsapp: { label: string; yes: string; no: string };
  errorDialog: { title: string; line: string; lineWithEmail: string; close: string };
}> = {
  en: {
    eyebrow: "Request a quote",
    title: "Build a project with us.",
    lede: "Tell us what you need.",
    fields: {
      name: "Full name",
      company: "Company",
      email: "Email",
      phone: "Phone",
      interest: "Interested in",
      message: "Your requirements",
    },
    interests: {
      equipment: "Construction equipment",
      trucks: "Trucks",
      gypsum: "Gypsum board line",
      glass: "Glass line",
      other: "Something else",
    },
    choose: "Select one",
    optional: "optional",
    submit: "Send request",
    sending: "Sending",
    success: "Thank you. We have your request.",
    errors: {
      name: "Enter your full name.",
      email: "Enter a valid email.",
      phone: "Enter a valid phone number.",
      message: "Write at least 10 characters.",
      interest: "Choose one option.",
    },
    phoneField: {
      country: "Country code",
      search: "Search country or code",
      empty: "No country found",
      placeholder: "Enter your number",
    },
    whatsapp: { label: "WhatsApp connected?", yes: "Yes", no: "No" },
    errorDialog: {
      title: "Request not sent",
      line: "Our server has a problem. Please try again later.",
      lineWithEmail: "Our server has a problem. Please email us instead.",
      close: "Close",
    },
  },
  ar: {
    eyebrow: "اطلب عرض سعر",
    title: "ابنِ مشروعك معنا.",
    lede: "أخبرنا بما تحتاجه.",
    fields: {
      name: "الاسم الكامل",
      company: "الشركة",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      interest: "مهتم بـ",
      message: "متطلباتك",
    },
    interests: {
      equipment: "معدات الإنشاءات",
      trucks: "الشاحنات",
      gypsum: "خط ألواح الجبس",
      glass: "خط الزجاج",
      other: "شيء آخر",
    },
    choose: "اختر خيارًا",
    optional: "اختياري",
    submit: "أرسل الطلب",
    sending: "جارٍ الإرسال",
    success: "شكرًا لك. وصلنا طلبك.",
    errors: {
      name: "أدخل اسمك الكامل.",
      email: "أدخل بريدًا إلكترونيًا صحيحًا.",
      phone: "أدخل رقم هاتف صحيحًا.",
      message: "اكتب 10 أحرف على الأقل.",
      interest: "اختر خيارًا واحدًا.",
    },
    phoneField: {
      country: "رمز الدولة",
      search: "ابحث عن دولة أو رمز",
      empty: "لا توجد دولة مطابقة",
      placeholder: "أدخل رقمك",
    },
    whatsapp: { label: "متصل بواتساب؟", yes: "نعم", no: "لا" },
    errorDialog: {
      title: "لم يُرسل الطلب",
      line: "يوجد خلل في الخادم. يُرجى المحاولة لاحقًا.",
      lineWithEmail: "يوجد خلل في الخادم. يُرجى مراسلتنا بالبريد الإلكتروني.",
      close: "إغلاق",
    },
  },
};
