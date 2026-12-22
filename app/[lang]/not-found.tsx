import type { Metadata } from "next";

import { PageFrame } from "@/components/layout/page-frame";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { UI } from "@/content/ui";
import { getLocale } from "@/lib/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: UI[await getLocale()].notFoundTitle };
}

/** Branded 404 (Next adds noindex). The header and footer stay, so the site is one click away. */
export default async function NotFound() {
  const ui = UI[await getLocale()];
  return (
    <PageFrame>
      <div className="on-dark bg-night pt-32 pb-24 text-bone lg:pt-44 lg:pb-40">
        <Container>
          <p aria-hidden="true" className="text-figure font-semibold text-signal">
            404
          </p>
          <h1 className="mt-6 text-headline font-semibold">{ui.notFoundTitle}</h1>
          <p className="mt-4 text-lede text-bone/80">{ui.notFoundLine}</p>
          <Link href="/" className={`${buttonVariants({ variant: "signal", size: "lg" })} mt-8`}>
            {ui.home}
            <ArrowIcon />
          </Link>
        </Container>
      </div>
    </PageFrame>
  );
}
