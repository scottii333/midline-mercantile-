import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ABOUT } from "@/content/home";
import { PHOTOS } from "@/content/media";
import { getLocale } from "@/lib/i18n/locale";
import { SITE } from "@/lib/site-config";

/**
 * A wide port photo wipes in, then a short text block. The three groups we serve are pills whose
 * lines meet at one node holding the logo: the midline.
 */
export async function AboutSection() {
  const locale = await getLocale();
  const { eyebrow, title, body, audience } = ABOUT[locale];
  const photo = PHOTOS.port;
  return (
    <section id="about" aria-labelledby="about-title" className="bg-sand px-3 py-3 lg:px-8">
      <div className="shape-sharp rounded-band bg-bone py-20 lg:py-32">
        <Reveal>
          <Container>
            <div
              data-reveal="side"
              className="relative aspect-4/3 overflow-hidden rounded-card sm:aspect-16/9 lg:aspect-21/9"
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
                <div className="mt-8 flex items-center">
                  <ul className="relative flex flex-1 flex-col gap-3 pe-6 before:absolute before:inset-y-6 before:end-0 before:w-0.5 before:bg-signal-deep/40">
                    {audience.map((group) => (
                      <li
                        key={group}
                        data-reveal="rise"
                        className="relative rounded-chip border border-silver bg-paper px-6 py-3 text-base font-semibold shadow-card after:absolute after:-end-6 after:top-1/2 after:h-0.5 after:w-6 after:bg-signal-deep/40 sm:text-lede"
                      >
                        {group}
                      </li>
                    ))}
                  </ul>
                  <div
                    aria-hidden="true"
                    className="relative size-16 shrink-0 before:absolute before:end-full before:top-1/2 before:h-0.5 before:w-4 before:bg-signal-deep/40"
                  >
                    <span className="absolute inset-0 animate-ping-ring rounded-full border-2 border-signal-deep motion-reduce:hidden" />
                    <Image
                      src={SITE.logo}
                      alt=""
                      width={64}
                      height={64}
                      className="size-16 rounded-full ring-4 ring-paper"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </Reveal>
      </div>
    </section>
  );
}
