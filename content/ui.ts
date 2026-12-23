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
  pauseMotion: string;
  playMotion: string;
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
    pauseMotion: "Pause motion",
    playMotion: "Play motion",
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
    pauseMotion: "إيقاف الحركة",
    playMotion: "تشغيل الحركة",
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
    message: string;
    interest: string;
    unavailable: string;
  };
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
      name: "Enter your name.",
      email: "Enter a valid email.",
      message: "Tell us what you need.",
      interest: "Choose one option.",
      unavailable: "We could not send this. Please try again later.",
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
      name: "أدخل اسمك.",
      email: "أدخل بريدًا إلكترونيًا صحيحًا.",
      message: "أخبرنا بما تحتاجه.",
      interest: "اختر خيارًا واحدًا.",
      unavailable: "تعذّر الإرسال. يُرجى المحاولة لاحقًا.",
    },
  },
};
