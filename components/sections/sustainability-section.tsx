import Image from "next/image";

import { ExpandMedia } from "@/components/motion/expand-media";
import { ParallaxMedia } from "@/components/motion/parallax-media";
import { WordScrub } from "@/components/motion/word-scrub";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SUSTAINABILITY } from "@/content/home";
import { PHOTOS } from "@/content/media";
import { getLocale } from "@/lib/i18n/locale";

/** The city photo opens from a frame to the full screen, then one statement fills in word by word. */
export async function SustainabilitySection() {
  const locale = await getLocale();
  const { eyebrow, statement } = SUSTAINABILITY[locale];
  return (
    <section
      aria-labelledby="sustainability-title"
      className="on-dark relative isolate flex min-h-[80svh] flex-col justify-end overflow-hidden bg-bone pt-48 pb-16 text-bone lg:min-h-dvh lg:pb-24"
    >
      <ExpandMedia>
        <ParallaxMedia>
          <Image
            src={PHOTOS.city.image}
            alt=""
            fill
            sizes="100vw"
            quality={70}
            className="object-cover"
          />
        </ParallaxMedia>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/45 via-40% to-transparent" />
      </ExpandMedia>
      <Container>
        <Eyebrow as="h2" id="sustainability-title" tone="light">
          {eyebrow}
        </Eyebrow>
        <WordScrub text={statement} className="mt-6 max-w-[24ch] text-statement font-semibold" />
      </Container>
    </section>
  );
}
