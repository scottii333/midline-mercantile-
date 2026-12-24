import type { Localized } from "@/content/types";

/** Home page copy. Short and plain: see AGENTS.md section 10. */

export const HOME_META: Localized<{ title: string; description: string }> = {
  en: {
    title: "Midline Mercantile | Trucks, Equipment & Production Lines",
    description:
      "Midline Mercantile supplies heavy trucks, construction equipment, and gypsum board and glass production lines from five leading global makers.",
  },
  ar: {
    title: "ميدلاين التجارية | شاحنات ومعدات وخطوط إنتاج",
    description:
      "تورّد ميدلاين التجارية الشاحنات الثقيلة ومعدات الإنشاءات وخطوط إنتاج ألواح الجبس والزجاج من خمس شركات عالمية رائدة في التصنيع.",
  },
};

export const HERO: Localized<{
  eyebrow: string;
  title: string;
  lede: string;
  primary: string;
  secondary: string;
  facts: { label: string; hasPlus?: boolean }[];
  slides: { group: string; go: string; labels: string[] };
}> = {
  en: {
    eyebrow: "Trading company",
    title: "Trucks, machines and production lines.",
    lede: "Supplied from leading global makers.",
    primary: "Request a quote",
    secondary: "What we supply",
    facts: [
      { label: "Activities" },
      { label: "Partner makers" },
      { label: "Projects completed", hasPlus: true },
      { label: "Colleagues" },
    ],
    slides: {
      group: "Hero photos",
      go: "Show photo",
      labels: ["Sites", "Equipment", "Trucks", "Gypsum", "Glass"],
    },
  },
  ar: {
    eyebrow: "شركة تجارية",
    title: "شاحنات ومعدات وخطوط إنتاج.",
    lede: "نوفّرها من كبرى الشركات العالمية المصنِّعة.",
    primary: "اطلب عرض سعر",
    secondary: "ما نوفّره",
    facts: [
      { label: "أنشطة" },
      { label: "شركات مصنِّعة شريكة" },
      { label: "مشروعًا منجزًا", hasPlus: true },
      { label: "زملاء" },
    ],
    slides: {
      group: "صور الواجهة",
      go: "عرض الصورة",
      labels: ["المواقع", "المعدات", "الشاحنات", "الجبس", "الزجاج"],
    },
  },
};

export type ActivityId = "equipment" | "trucks" | "gypsum" | "glass";

export type Activity = { id: ActivityId; title: string; line: string; points: string[] };

export const ACTIVITIES: Localized<{
  eyebrow: string;
  title: string;
  quote: string;
  items: Activity[];
}> = {
  en: {
    eyebrow: "What we supply",
    title: "Four activities.",
    quote: "Get a quote",
    items: [
      {
        id: "equipment",
        title: "Construction equipment",
        line: "Excavators, cranes, loaders and concrete machines.",
        points: ["Excavators", "Cranes", "Loaders", "Concrete machinery"],
      },
      {
        id: "trucks",
        title: "Truck trading",
        line: "Dump trucks, tractor heads and heavy transport.",
        points: ["Dump trucks", "Tractor heads", "Heavy transport", "Road and site vehicles"],
      },
      {
        id: "gypsum",
        title: "Gypsum board lines",
        line: "Turnkey lines from raw material to packaging.",
        points: ["Raw material handling", "Mixing and forming", "Drying and cutting", "Packaging"],
      },
      {
        id: "glass",
        title: "Glass lines",
        line: "Machines for cutting, forming, melting and processing.",
        points: ["Cutting", "Forming", "Melting", "Processing"],
      },
    ],
  },
  ar: {
    eyebrow: "ما نوفّره",
    title: "أربعة أنشطة.",
    quote: "اطلب عرض سعر",
    items: [
      {
        id: "equipment",
        title: "معدات الإنشاءات",
        line: "حفارات ورافعات ولوادر وآلات خرسانة.",
        points: ["حفارات", "رافعات", "لوادر", "آلات الخرسانة"],
      },
      {
        id: "trucks",
        title: "تجارة الشاحنات",
        line: "شاحنات قلاب ورؤوس جرّارة ونقل ثقيل.",
        points: ["شاحنات قلاب", "رؤوس جرّارة", "نقل ثقيل", "مركبات الطرق والمواقع"],
      },
      {
        id: "gypsum",
        title: "خطوط ألواح الجبس",
        line: "خطوط متكاملة من المواد الخام حتى التعبئة.",
        points: ["مناولة المواد الخام", "الخلط والتشكيل", "التجفيف والقص", "التعبئة"],
      },
      {
        id: "glass",
        title: "خطوط الزجاج",
        line: "آلات للقص والتشكيل والصهر والمعالجة.",
        points: ["القص", "التشكيل", "الصهر", "المعالجة"],
      },
    ],
  },
};

export const SUSTAINABILITY: Localized<{ eyebrow: string; statement: string }> = {
  en: {
    eyebrow: "Sustainability",
    statement: "Sustainable solutions that protect the environment and support communities.",
  },
  ar: {
    eyebrow: "الاستدامة",
    statement: "حلول مستدامة تحمي البيئة وتدعم المجتمعات.",
  },
};

export const SUPPLIERS: Localized<{ eyebrow: string; title: string; note: string }> = {
  en: {
    eyebrow: "Our suppliers",
    title: "Leading global makers.",
    note: "Equipment and machinery partners.",
  },
  ar: {
    eyebrow: "مورّدونا",
    title: "كبرى الشركات العالمية المصنِّعة.",
    note: "شركاء في المعدات والآلات.",
  },
};

export const WHY: Localized<{
  eyebrow: string;
  title: string;
  items: { title: string; line: string }[];
}> = {
  en: {
    eyebrow: "Why Midline Mercantile",
    title: "Six reasons to work with us.",
    items: [
      { title: "Genuine products", line: "Sourced from our partner makers." },
      { title: "Lasting quality", line: "Built to perform on site." },
      { title: "Fast, fitted solutions", line: "Consultation and timely delivery." },
      { title: "After-sales support", line: "Training, maintenance and technical advice." },
      { title: "Industry experience", line: "Trucks, equipment and production lines." },
      { title: "Global partnerships", line: "Five leading makers behind us." },
    ],
  },
  ar: {
    eyebrow: "لماذا ميدلاين التجارية",
    title: "ستة أسباب للعمل معنا.",
    items: [
      { title: "منتجات أصلية", line: "من شركائنا المصنِّعين مباشرة." },
      { title: "جودة تدوم", line: "مصنوعة لتؤدي في الموقع." },
      { title: "حلول سريعة ومناسبة", line: "استشارة وتسليم في الموعد." },
      { title: "دعم ما بعد البيع", line: "تدريب وصيانة ومشورة فنية." },
      { title: "خبرة في المجال", line: "شاحنات ومعدات وخطوط إنتاج." },
      { title: "شراكات عالمية", line: "خمس شركات رائدة خلفنا." },
    ],
  },
};

export const ABOUT: Localized<{
  eyebrow: string;
  title: string;
  body: string;
  audience: string[];
}> = {
  en: {
    eyebrow: "About us",
    title: "A trading partner for builders and factories.",
    body: "We focus on quality, efficiency and reliability. We stay with a project from the first quote to after-sales.",
    audience: ["Contractors", "Developers", "Factories"],
  },
  ar: {
    eyebrow: "من نحن",
    title: "شريك تجاري للمقاولين والمصانع.",
    body: "نركّز على الجودة والكفاءة والموثوقية. ونرافق المشروع من أول عرض سعر حتى خدمة ما بعد البيع.",
    audience: ["المقاولون", "المطوّرون", "المصانع"],
  },
};
