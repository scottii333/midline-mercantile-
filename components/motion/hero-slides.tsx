"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useSyncExternalStore } from "react";

import { heroSlides, SLIDE_INTERVAL_MS } from "@/components/motion/hero-slide-store";
import { cn } from "@/lib/utils";

export type HeroSlide = { image: StaticImageData; alt: string };

/** Wait after the page has loaded before the other photos are fetched. */
const WARMUP_MS = 1500;

/**
 * The hero photo, rotating through the activities with a quick crossfade and a slow push-in. Only
 * the first photo is in the page and it is the preloaded LCP image; the others are fetched after
 * the page has loaded, so they never compete with it. It stays on the first photo under reduced
 * motion and pauses in a hidden tab. `HeroSlideStatus` shows and controls where it is.
 */
export function HeroSlides({ slides }: { slides: readonly HeroSlide[] }) {
  const { active, previous, isReady } = useSyncExternalStore(
    heroSlides.subscribe,
    heroSlides.getSnapshot,
    heroSlides.getServerSnapshot,
  );

  useEffect(() => {
    heroSlides.reset(slides.length);
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let warmup: ReturnType<typeof setTimeout> | undefined;
    function afterLoad() {
      warmup = setTimeout(heroSlides.makeReady, WARMUP_MS);
    }
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });

    return () => {
      window.removeEventListener("load", afterLoad);
      clearTimeout(warmup);
    };
  }, [slides.length]);

  // The timer starts over on every change, so a click gets a full turn before the next photo.
  useEffect(() => {
    if (!isReady) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (!document.hidden) heroSlides.next();
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isReady, active]);

  return (
    <>
      {slides.map((slide, index) => {
        if (index > 0 && !isReady) return null;
        const isActive = index === active;
        const isLeaving = index === previous;
        return (
          <div
            key={slide.image.src}
            aria-hidden={!isActive}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-in-out motion-reduce:transition-none",
              isActive ? "opacity-100" : "opacity-0",
            )}
          >
            <div
              className={cn(
                "absolute inset-0",
                (isActive || isLeaving) && "animate-push-in motion-reduce:animate-none",
              )}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                preload={index === 0}
                sizes="100vw"
                quality={70}
                className="object-cover"
              />
            </div>
          </div>
        );
      })}
    </>
  );
}
