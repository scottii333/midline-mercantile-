import type { Metadata } from "next";

import { PageFrame } from "@/components/layout/page-frame";
import { AboutSection } from "@/components/sections/about-section";
import { ActivitiesSection } from "@/components/sections/activities-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { SuppliersSection } from "@/components/sections/suppliers-section";
import { SustainabilitySection } from "@/components/sections/sustainability-section";
import { WhySection } from "@/components/sections/why-section";
import { JsonLd } from "@/components/seo/json-ld";
import { HOME_META } from "@/content/home";
import { getLocale } from "@/lib/i18n/locale";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { localeAlternates, openGraphFor, robotsFor } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const text = HOME_META[locale];
  const robots = robotsFor(locale);
  return {
    title: { absolute: text.title },
    description: text.description,
    alternates: localeAlternates("/", locale),
    openGraph: openGraphFor(text, "/", locale),
    ...(robots ? { robots } : {}),
  };
}

/** One long page: each section has its own anchor id for the header links. */
export default function HomePage() {
  return (
    <PageFrame>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <HeroSection />
      <ActivitiesSection />
      <SustainabilitySection />
      <SuppliersSection />
      <WhySection />
      <AboutSection />
      <ContactSection />
    </PageFrame>
  );
}
