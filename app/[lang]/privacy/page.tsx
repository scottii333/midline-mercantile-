import type { Metadata } from "next";

import { PageFrame } from "@/components/layout/page-frame";
import { Container } from "@/components/ui/container";
import { PRIVACY } from "@/content/privacy";
import { getLocale } from "@/lib/i18n/locale";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata(PRIVACY[locale], "/privacy", locale);
}

/** Legal page: plain and still, with no entrance animations. */
export default async function PrivacyPage() {
  const locale = await getLocale();
  const { heading, sections } = PRIVACY[locale];
  return (
    <PageFrame>
      <div className="bg-bone pt-32 pb-20 lg:pt-44 lg:pb-32">
        <Container>
          <h1 className="text-headline font-semibold">{heading}</h1>
          <div className="mt-12 max-w-2xl">
            {sections.map((section) => (
              <section key={section.title} className="border-t border-silver py-6">
                <h2 className="text-title font-semibold">{section.title}</h2>
                <p className="mt-2 text-lede text-slate-mute">{section.text}</p>
              </section>
            ))}
          </div>
        </Container>
      </div>
    </PageFrame>
  );
}
