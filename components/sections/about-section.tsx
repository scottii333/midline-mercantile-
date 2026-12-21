import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ABOUT } from "@/content/home";
import { PHOTOS } from "@/content/media";
import { getLocale } from "@/lib/i18n/locale";

/** A wide port photo wipes in, then a short text block and the three groups we serve. */
export async function AboutSection() {
  const locale = await getLocale();
  const { eyebrow, title, body, audience } = ABOUT[locale];
  const photo = PHOTOS.port;
  return (
    <section id="about" aria-labelledby="about-title" className="bg-paper py-20 lg:py-32">
      <Reveal>
        <Container>
          <div
            data-reveal="side"
            className="relative aspect-4/3 overflow-hidden rounded-photo sm:aspect-16/9 lg:aspect-21/9"
          >
            <Image
              src={photo.image}
              alt={photo.alt[locale]}
              fill
              sizes="(min-width: 1400px) 1336px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-16">
            <div data-reveal className="lg:col-span-6">
              <Eyebrow>{eyebrow}</Eyebrow>
              <h2 id="about-title" className="mt-4 text-headline font-semibold text-balance">
                {title}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p data-reveal className="max-w-[44ch] text-lede text-slate-mute">
                {body}
              </p>
              <ul className="mt-8 grid grid-cols-3 border-t border-ink/20">
                {audience.map((group) => (
                  <li
                    key={group}
                    data-reveal="rise"
                    className="border-b border-ink/20 py-5 pe-3 text-base font-semibold not-first:border-s not-first:ps-4 sm:text-lede"
                  >
                    {group}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
