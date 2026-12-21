import type { StaticImageData } from "next/image";

import type { Localized } from "@/content/types";
import city from "@/public/images/city-under-construction.webp";
import crane from "@/public/images/crane-and-excavator.webp";
import engineers from "@/public/images/team-engineers-on-site.webp";
import glass from "@/public/images/glass-production-line.webp";
import gypsum from "@/public/images/gypsum-production-line.webp";
import hero from "@/public/images/site-aerial-hero.webp";
import port from "@/public/images/port-logistics-yard.webp";
import trucks from "@/public/images/tractor-trucks-yard.webp";

export type Photo = { image: StaticImageData; alt: Localized<string> };

/**
 * Site photography. AI-generated stand-ins (Google Flow, Nano Banana 3). Replace with real
 * Midline Mercantile photography when available; keep the file names and aspect ratios.
 */
export const PHOTOS = {
  hero: {
    image: hero,
    alt: {
      en: "Dump truck and excavators working on a construction site at golden hour",
      ar: "شاحنة قلاب وحفارات تعمل في موقع إنشاء عند الغروب",
    },
  },
  crane: {
    image: crane,
    alt: {
      en: "Crawler crane and excavator against an evening sky",
      ar: "رافعة زاحفة وحفار تحت سماء المساء",
    },
  },
  trucks: {
    image: trucks,
    alt: { en: "Row of heavy tractor trucks at dusk", ar: "صف من الشاحنات الثقيلة عند الغسق" },
  },
  gypsum: {
    image: gypsum,
    alt: {
      en: "Gypsum board production line inside a factory hall",
      ar: "خط إنتاج ألواح الجبس داخل مصنع",
    },
  },
  glass: {
    image: glass,
    alt: {
      en: "Hot glass ribbon moving through a production line",
      ar: "شريط زجاج ساخن يمر عبر خط الإنتاج",
    },
  },
  city: {
    image: city,
    alt: {
      en: "City skyline under construction at blue hour with a new road and young trees",
      ar: "أفق مدينة قيد الإنشاء عند الغسق مع طريق جديد وأشجار فتية",
    },
  },
  port: {
    image: port,
    alt: {
      en: "Container port and truck yard at dawn",
      ar: "ميناء حاويات وساحة شاحنات عند الفجر",
    },
  },
  engineers: {
    image: engineers,
    alt: {
      en: "Two engineers reviewing plans on a tablet at a construction site",
      ar: "مهندسان يراجعان المخططات على جهاز لوحي في موقع إنشاء",
    },
  },
} as const satisfies Record<string, Photo>;
