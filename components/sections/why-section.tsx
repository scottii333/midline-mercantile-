import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { WHY } from "@/content/home";
import { PHOTOS } from "@/content/media";
import { getLocale } from "@/lib/i18n/locale";

/** Sticky heading and photo on one side, six numbered reasons scrolling on the other. */
export async function WhySection() {
  const locale = await getLocale();
  const { eyebrow, title, items } = WHY[locale];
  const photo = PHOTOS.engineers;
  return (
    <section id="why" aria-labelledby="why-title" className="bg-bone py-20 lg:py-32">
      <Reveal>
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div data-reveal>
                <Eyebrow>{eyebrow}</Eyebrow>
                <h2 id="why-title" className="mt-4 text-headline font-semibold text-balance">
                  {title}
                </h2>
              </div>
              <div
                data-reveal="side"
                className="relative mt-8 hidden aspect-4/5 max-h-[55dvh] overflow-hidden rounded-photo lg:block"
              >
                <Image
                  src={photo.image}
                  alt={photo.alt[locale]}
                  fill
                  sizes="(min-width: 1400px) 540px, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <ol className="lg:col-span-7">
            {items.map((item, index) => (
              <li
                key={item.title}
                data-reveal="rise"
                className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-ink/20 py-8 first:border-t-2 first:border-ink sm:grid-cols-[4rem_1fr]"
              >
                <span
                  className="pt-1 text-eyebrow font-semibold text-signal-deep"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-title font-semibold">{item.title}</h3>
                  <p className="mt-2 text-lede text-slate-mute">{item.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Reveal>
    </section>
  );
}
