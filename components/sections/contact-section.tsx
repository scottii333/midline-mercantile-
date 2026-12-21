import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CONTACT } from "@/content/ui";
import { getLocale } from "@/lib/i18n/locale";

/** The one conversion point: a short quote form beside a large headline. */
export async function ContactSection() {
  const locale = await getLocale();
  const text = CONTACT[locale];
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-night py-20 text-bone lg:py-32"
    >
      <Reveal>
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-reveal className="lg:col-span-5">
            <Eyebrow tone="light">{text.eyebrow}</Eyebrow>
            <h2 id="contact-title" className="mt-4 text-headline font-semibold text-balance">
              {text.title}
            </h2>
            <p className="mt-4 text-lede text-bone/80">{text.lede}</p>
          </div>
          <div data-reveal="rise" className="lg:col-span-7">
            <ContactForm text={text} />
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
