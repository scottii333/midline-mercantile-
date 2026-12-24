import { HeroMotion } from "@/components/motion/hero-motion";
import { CountUp } from "@/components/motion/count-up";
import { HeroSlideStatus } from "@/components/motion/hero-slide-status";
import { HeroSlides } from "@/components/motion/hero-slides";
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

/** The first photo is the preloaded one; the rest follow the four activities. */
const SLIDE_PHOTOS = [
  PHOTOS.hero,
  PHOTOS.crane,
  PHOTOS.trucks,
  PHOTOS.gypsum,
  PHOTOS.glass,
] as const;

const FIGURES = [
  COMPANY.figures.activities,
  COMPANY.figures.suppliers,
  COMPANY.figures.projects,
  COMPANY.figures.colleagues,
] as const;

/**
 * Full-screen photo that changes between the activities, with the photo tabs beside the buttons.
 * The facts sit on a panel that rises from the section below, so the two screens join.
 */
export async function HeroSection() {
  const locale = await getLocale();
  const text = HERO[locale];
  const slides = SLIDE_PHOTOS.map((photo) => ({ image: photo.image, alt: photo.alt[locale] }));
  return (
    <HeroMotion className="on-dark relative isolate flex min-h-dvh flex-col justify-end overflow-hidden bg-night text-bone">
      <div data-bleed className="absolute inset-0 -z-10">
        <div data-hero-image-drift className="absolute inset-x-0 -inset-y-[8%]">
          <div data-hero-image className="absolute inset-0">
            <HeroSlides slides={slides} />
          </div>
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-night via-night/60 to-transparent lg:via-night/45" />
        <div className="absolute inset-0 bg-linear-to-r from-night/60 to-transparent to-70% rtl:bg-linear-to-l" />
      </div>
      <FloatingHexes />

      <Container className="pt-28">
        <Eyebrow tone="light" data-hero-rise>
          {text.eyebrow}
        </Eyebrow>
        <h1
          id="hero-title"
          data-hero-title
          className="mt-4 text-display font-semibold text-balance lg:mt-5"
        >
          {text.title}
        </h1>
        <div className="mt-5 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-5">
            <p data-hero-rise className="text-lede text-bone">
              {text.lede}
            </p>
            <div data-hero-fade className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/#contact" className={buttonVariants({ variant: "signal", size: "lg" })}>
                {text.primary}
                <ArrowIcon />
              </Link>
              <Link
                href="/#activities"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                {text.secondary}
              </Link>
            </div>
          </div>
          <div data-hero-fade className="lg:col-span-7">
            <HeroSlideStatus
              labels={text.slides.labels}
              groupLabel={text.slides.group}
              goLabel={text.slides.go}
            />
          </div>
        </div>

        <dl
          data-hero-fade
          className="sheet-tab mt-6 grid grid-cols-2 gap-x-6 gap-y-3 bg-sand px-5 pt-5 pb-3 text-ink sm:px-8 lg:mt-12 lg:grid-cols-4 lg:px-10 lg:pt-8 lg:pb-5"
        >
          {text.facts.map((fact, index) => (
            <div key={fact.label} data-hero-cell className="flex items-baseline gap-2 lg:gap-3">
              <dt className="order-2 text-nav text-slate-mute">{fact.label}</dt>
              <dd className="text-title font-semibold lg:text-headline">
                <CountUp value={FIGURES[index]} isScrubbed={false} />
                {fact.hasPlus ? "+" : null}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </HeroMotion>
  );
}
