import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { HexClip } from "@/components/ui/hex-clip";
import { WHY } from "@/content/home";
import { PHOTOS } from "@/content/media";
import { getLocale } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";

/** Reasons beside the photo on each side of it, on a large screen. */
const PER_SIDE = 3;
const ROW_START = ["lg:row-start-1", "lg:row-start-2", "lg:row-start-3"] as const;

/** A hexagon photo in the centre, three reasons on each side of it. One column on small screens. */
export async function WhySection() {
  const locale = await getLocale();
  const { eyebrow, title, items } = WHY[locale];
  const photo = PHOTOS.engineers;
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="overflow-hidden bg-paper py-20 lg:py-28"
    >
      <HexClip />
      <Reveal>
        <Container>
          <div data-reveal className="lg:text-center">
            <Eyebrow className="lg:mx-auto">{eyebrow}</Eyebrow>
            <h2 id="why-title" className="mt-4 text-headline font-semibold text-balance">
              {title}
            </h2>
          </div>
          <div className="relative mt-10 lg:mt-16">
            <div
              data-reveal="grow"
              className="relative mx-auto aspect-[0.88] w-3/4 max-w-sm lg:absolute lg:inset-y-0 lg:start-1/3 lg:h-full lg:w-1/3 lg:max-w-none"
            >
              <div className="absolute inset-0 bg-linear-to-br from-silver to-mist [clip-path:url(#hex-clip)]" />
              <div className="absolute inset-2 [clip-path:url(#hex-clip)]">
                <Image
                  src={photo.image}
                  alt={photo.alt[locale]}
                  fill
                  sizes="(min-width: 1400px) 450px, (min-width: 1024px) 33vw, 75vw"
                  className="object-cover"
                />
              </div>
            </div>
            <ul className="mt-10 grid lg:mt-0 lg:grid-cols-3 lg:grid-rows-3">
              {items.map((item, index) => (
                <li
                  key={item.title}
                  data-reveal="rise"
                  className={cn(
                    "border-t border-silver py-6 lg:min-h-44 lg:py-7",
                    ROW_START[index % PER_SIDE],
                    index < PER_SIDE ? "lg:col-start-1 lg:pe-8" : "lg:col-start-3 lg:ps-8",
                  )}
                >
                  <h3 className="text-title font-semibold text-balance">{item.title}</h3>
                  <p className="mt-2 text-lede text-slate-mute">{item.line}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
