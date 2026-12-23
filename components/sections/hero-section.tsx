import Image from "next/image";

import { HeroMotion } from "@/components/motion/hero-motion";
import { CountUp } from "@/components/motion/count-up";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FloatingHexes } from "@/components/ui/floating-hexes";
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
    <HeroMotion className="on-dark relative isolate flex min-h-dvh flex-col justify-end overflow-hidden bg-night text-bone">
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
        <div aria-hidden="true" className="absolute inset-0 hex-field opacity-20" />
      </div>
      <FloatingHexes />

      <Container className="pt-32 pb-8 lg:pb-12">
        <Eyebrow tone="light" data-hero-rise>
          {text.eyebrow}
        </Eyebrow>
        <h1
          id="hero-title"
          data-hero-title
          className="mt-5 max-w-[14ch] text-display font-semibold text-balance"
        >
          {text.title}
        </h1>
        <p data-hero-rise className="mt-6 max-w-[34ch] text-lede text-bone/85">
          {text.lede}
        </p>
        <div data-hero-fade className="mt-8 flex flex-col gap-3 sm:flex-row">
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
          className="mt-12 grid grid-cols-2 overflow-hidden rounded-card border border-bone/25 bg-night/70 md:backdrop-blur-md lg:mt-16 lg:grid-cols-4 lg:rounded-full"
        >
          {text.facts.map((fact, index) => (
            <div
              key={fact.label}
              data-hero-cell
              className="border-bone/20 px-6 py-5 even:border-s nth-[n+3]:border-t lg:px-8 lg:not-first:border-s lg:nth-[n+3]:border-t-0"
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
