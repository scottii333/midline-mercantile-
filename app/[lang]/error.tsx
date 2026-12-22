"use client";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { UI } from "@/content/ui";
import { useLocale } from "@/hooks/use-locale";

/** Shown when a page fails to render. Client Component, so it carries no site footer. */
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  const ui = UI[useLocale()];
  return (
    <main id="main" className="on-dark flex min-h-dvh items-center bg-night py-24 text-bone">
      <Container>
        <h1 className="text-headline font-semibold">{ui.errorTitle}</h1>
        <p className="mt-4 text-lede text-bone/80">{ui.errorLine}</p>
        <button
          type="button"
          onClick={retry}
          className={`${buttonVariants({ variant: "signal", size: "lg" })} mt-8`}
        >
          {ui.retry}
        </button>
      </Container>
    </main>
  );
}
