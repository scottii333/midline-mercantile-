import Image from "next/image";

import { ParallaxMedia } from "@/components/motion/parallax-media";
import { WordScrub } from "@/components/motion/word-scrub";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PHOTOS } from "@/content/media";
import { SUSTAINABILITY } from "@/content/home";
import { getLocale } from "@/lib/i18n/locale";

/**
 * A rounded card inset in the page: the city photo drifts slower than the page under a navy-to-blue
 * wash, with one statement that fills in word by word.
 */
export async function SustainabilitySection() {
  const locale = await getLocale();
  const { eyebrow, statement } = SUSTAINABILITY[locale];
  return (
    <section aria-labelledby="sustainability-title" className="bg-bone px-3 py-3 lg:px-8">
      <div className="on-dark relative isolate overflow-hidden rounded-band bg-night py-28 text-bone lg:py-48">
        <ParallaxMedia>
          <Image
            src={PHOTOS.city.image}
            alt=""
            fill
            sizes="100vw"
            quality={65}
            className="object-cover"
          />
        </ParallaxMedia>
        <div
          data-bleed
          className="absolute inset-0 -z-10 bg-linear-to-br from-night/90 via-deep/65 to-signal-deep/35"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 hex-field opacity-15" />
        <Container>
          <Eyebrow as="h2" id="sustainability-title" tone="light">
            {eyebrow}
          </Eyebrow>
          <WordScrub text={statement} className="mt-6 max-w-[22ch] text-statement font-semibold" />
        </Container>
      </div>
    </section>
  );
}
