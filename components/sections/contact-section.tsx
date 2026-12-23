import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FloatingHexes } from "@/components/ui/floating-hexes";
import { CONTACT } from "@/content/ui";
import { getLocale } from "@/lib/i18n/locale";

/**
 * The one conversion point: a short headline on a deep blue sheet, and the quote form as a light
 * card floating on it. The sheet's gradient carries on into the footer, so they read as one piece.
 */
export async function ContactSection() {
  const locale = await getLocale();
  const text = CONTACT[locale];
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="on-dark relative isolate overflow-hidden bg-linear-to-b from-night via-dusk to-tide py-20 text-bone lg:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute -end-1/4 -top-1/4 -z-10 size-[60rem] rounded-full bg-signal/20 blur-3xl"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 hex-field opacity-15" />
      <FloatingHexes />
      <Reveal>
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-reveal className="lg:col-span-5">
            <Eyebrow tone="light">{text.eyebrow}</Eyebrow>
            <h2 id="contact-title" className="mt-4 text-headline font-semibold text-balance">
              {text.title}
            </h2>
            <p className="mt-4 text-lede text-bone/85">{text.lede}</p>
          </div>
          <div
            data-reveal="rise"
            className="rounded-card bg-paper p-6 text-ink shadow-lift sm:p-10 lg:col-span-7"
          >
            <ContactForm text={text} />
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
