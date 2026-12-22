import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { HexClip } from "@/components/ui/hex-clip";
import { WHY } from "@/content/home";
import { PHOTOS } from "@/content/media";
import { getLocale } from "@/lib/i18n/locale";

/** Sticky heading and a hexagon photo on one side, six numbered reasons as soft cards on the other. */
export async function WhySection() {
  const locale = await getLocale();
  const { eyebrow, title, items } = WHY[locale];
  const photo = PHOTOS.engineers;
  return (
    <section id="why" aria-labelledby="why-title" className="bg-paper py-20 lg:py-32">
      <HexClip />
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
                className="relative mt-8 hidden aspect-4/5 max-h-[55dvh] lg:block"
              >
                <div className="absolute inset-0 scale-[1.04] bg-linear-to-br from-silver to-mist [clip-path:url(#hex-clip)]" />
                <div className="absolute inset-0 [clip-path:url(#hex-clip)]">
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
          </div>
          <ol className="grid gap-4 lg:col-span-7">
            {items.map((item, index) => (
              <li
                key={item.title}
                data-reveal="rise"
                className="flex gap-5 rounded-card border border-silver bg-bone p-6 transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-lift motion-reduce:transition-none"
              >
                <span
                  className="grid size-12 shrink-0 place-items-center bg-signal-deep text-eyebrow font-semibold text-paper [clip-path:url(#hex-clip)]"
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
