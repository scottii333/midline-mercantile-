import Image from "next/image";

import { HeroMotion } from "@/components/motion/hero-motion";
import { CountUp } from "@/components/motion/count-up";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Link } from "@/components/ui/link";
import { COMPANY } from "@/content/company";
import { HERO } from "@/content/home";
import { PHOTOS } from "@/content/media";
import { getLocale } from "@/lib/i18n/locale";

const FIGURES = [
  COMPANY.figures.activities,
  COMPANY.figures.suppliers,
  COMPANY.figures.projects,
  COMPANY.figures.colleagues,
] as const;

/** Full-screen aerial photo. The photo settles, the headline rises, the facts count up. */
export async function HeroSection() {
  const locale = await getLocale();
  const text = HERO[locale];
  const photo = PHOTOS.hero;
  return (
    <HeroMotion className="relative isolate flex min-h-dvh flex-col justify-end overflow-hidden bg-night text-bone">
      <div data-bleed className="absolute inset-0 -z-10">
        <div data-hero-image-drift className="absolute inset-x-0 -inset-y-[8%]">
          <div data-hero-image className="absolute inset-0">
            <Image
              src={photo.image}
              alt={photo.alt[locale]}
              fill
              preload
              sizes="100vw"
              quality={70}
              className="object-cover"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-night via-night/55 to-night/20" />
      </div>

      <Container className="pt-32 pb-8 lg:pb-12">
        <Eyebrow tone="light" data-hero-rise>
          {text.eyebrow}
        </Eyebrow>
        <h1
          id="hero-title"
          data-hero-rise
          className="mt-5 max-w-[14ch] text-display font-semibold text-balance"
        >
          {text.title}
        </h1>
        <p data-hero-rise className="mt-6 max-w-[34ch] text-lede text-bone/85">
          {text.lede}
        </p>
        <div data-hero-rise className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/#contact" className={buttonVariants({ variant: "signal", size: "lg" })}>
            {text.primary}
            <ArrowIcon />
          </Link>
          <Link href="/#activities" className={buttonVariants({ variant: "outline", size: "lg" })}>
            {text.secondary}
          </Link>
        </div>

        <dl
          data-hero-fade
          className="mt-12 grid grid-cols-2 border-t border-bone/25 lg:mt-16 lg:grid-cols-4"
        >
          {text.facts.map((fact, index) => (
            <div
              key={fact.label}
              className="border-b border-bone/25 py-5 pe-4 lg:border-b-0 lg:not-first:border-s lg:not-first:ps-6"
            >
              <dd className="text-headline font-semibold">
                <CountUp value={FIGURES[index]} isScrubbed={false} />
                {fact.hasPlus ? "+" : null}
              </dd>
              <dt className="mt-1 text-nav text-bone/75">{fact.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </HeroMotion>
  );
}
