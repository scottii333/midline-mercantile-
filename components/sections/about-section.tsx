import Image from "next/image";

import { ParallaxMedia } from "@/components/motion/parallax-media";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ABOUT } from "@/content/home";
import { PHOTOS } from "@/content/media";
import { getLocale } from "@/lib/i18n/locale";

/**
 * The port photo fills the top of the sheet and the heading is cut into its corner. Below it, a
 * short text and the three groups we serve.
 */
export async function AboutSection() {
  const locale = await getLocale();
  const { eyebrow, title, body, audience } = ABOUT[locale];
  const photo = PHOTOS.port;
  return (
    <section id="about" aria-labelledby="about-title" className="bg-sand px-3 py-3 lg:px-8">
      <div className="shape-sharp overflow-hidden rounded-band bg-bone pb-16 lg:pb-24">
        <Reveal>
          <div className="relative isolate aspect-4/3 overflow-hidden sm:aspect-16/9 lg:aspect-2/1">
            <ParallaxMedia>
              <Image
                src={photo.image}
                alt={photo.alt[locale]}
                fill
                sizes="(min-width: 1024px) 96vw, 100vw"
                className="object-cover"
              />
            </ParallaxMedia>
          </div>
          <Container>
            <div className="relative -ms-4 w-fit max-w-[95%] bg-bone ps-4 pe-8 pt-8 max-lg:-mt-10 sm:-ms-6 sm:ps-6 lg:-ms-8 lg:-mt-40 lg:max-w-3xl lg:ps-8 lg:pe-16 lg:pt-12">
              <div data-reveal>
                <Eyebrow>{eyebrow}</Eyebrow>
                <h2 id="about-title" className="mt-4 text-headline font-semibold text-balance">
                  {title}
                </h2>
              </div>
            </div>
            <div className="mt-8 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-16">
              <p data-reveal className="max-w-[44ch] text-lede text-slate-mute lg:col-span-5">
                {body}
              </p>
              <ul className="grid gap-6 sm:grid-cols-3 lg:col-span-7">
                {audience.map((group) => (
                  <li key={group} className="relative pt-4 text-title font-semibold">
                    <span
                      aria-hidden="true"
                      data-reveal="line"
                      className="absolute inset-x-0 top-0 h-0.5 bg-signal-deep"
                    />
                    <span data-reveal className="block">
                      {group}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </Reveal>
      </div>
    </section>
  );
}
