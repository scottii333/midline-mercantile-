"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export type HeroSlide = { image: StaticImageData; alt: string };

const SLIDES = {
  /** Time each photo stays before the next one fades in. */
  intervalMs: 6500,
  /** Wait after the page has loaded before the other photos are fetched. */
  warmupMs: 1500,
} as const;

type State = { active: number; previous: number | null };

/**
 * The hero photo, rotating through the activities with a crossfade and a slow push-in. Only the
 * first photo is in the page and it is the preloaded LCP image; the others are fetched after the
 * page has loaded, so they never compete with it. It stays on the first photo under reduced
 * motion, pauses in a hidden tab, and stops when the footer's pause control is on.
 */
export function HeroSlides({ slides }: { slides: readonly HeroSlide[] }) {
  const [state, setState] = useState<State>({ active: 0, previous: null });
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let interval: ReturnType<typeof setInterval> | undefined;
    let warmup: ReturnType<typeof setTimeout> | undefined;

    function tick() {
      if (document.hidden || document.documentElement.dataset.motion === "paused") return;
      setState((current) => ({
        active: (current.active + 1) % slides.length,
        previous: current.active,
      }));
    }

    function start() {
      setIsReady(true);
      interval = setInterval(tick, SLIDES.intervalMs);
    }

    function afterLoad() {
      warmup = setTimeout(start, SLIDES.warmupMs);
    }

    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });

    return () => {
      window.removeEventListener("load", afterLoad);
      clearTimeout(warmup);
      clearInterval(interval);
    };
  }, [slides.length]);

  return (
    <>
      {slides.map((slide, index) => {
        if (index > 0 && !isReady) return null;
        const isActive = index === state.active;
        const isLeaving = index === state.previous;
        return (
          <div
            key={slide.image.src}
            aria-hidden={!isActive}
            className={cn(
              "absolute inset-0 transition-opacity duration-[1400ms] ease-in-out motion-reduce:transition-none",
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
