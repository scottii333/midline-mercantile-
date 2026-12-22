"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

const STORY = {
  /** The next photo wipes up while its text block travels from 75% to 25% of the screen. */
  start: "top 75%",
  end: "top 25%",
  scrub: 0.6,
  /** The circuit line beside the list draws from the top while the list crosses the screen. */
  spineStart: "top 60%",
  spineEnd: "bottom 70%",
  /** The incoming photo settles from this scale, so it drifts slower than its frame. */
  imageScale: 1.2,
} as const;

export type StoryFrame = { id: string; image: StaticImageData };

type ActivityStoryProps = { frames: readonly StoryFrame[]; children: ReactNode };

/**
 * Sticky photo story. On desktop one photo frame stays pinned beside the text; as each text block
 * scrolls in, its photo wipes up over the last (scrubbed, so it reverses on the way back). On
 * mobile and under reduced motion there is no frame: each block shows its own photo (see the
 * section), so nothing here is needed.
 */
export function ActivityStory({ frames, children }: ActivityStoryProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-story-item]");
        const photos = gsap.utils.toArray<HTMLElement>("[data-story-frame]");
        gsap.fromTo(
          "[data-story-spine]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-story-list]",
              start: STORY.spineStart,
              end: STORY.spineEnd,
              scrub: STORY.scrub,
            },
          },
        );
        photos.forEach((photo, index) => {
          if (index === 0) return;
          const trigger = {
            trigger: items[index],
            start: STORY.start,
            end: STORY.end,
            scrub: STORY.scrub,
          };
          gsap.fromTo(
            photo,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: trigger },
          );
          gsap.fromTo(
            photo.querySelector("img"),
            { scale: STORY.imageScale },
            { scale: 1, ease: "none", scrollTrigger: trigger },
          );
        });
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="hidden lg:col-span-5 lg:block motion-reduce:lg:hidden">
        <div className="sticky top-24 aspect-4/5 max-h-[calc(100dvh-8rem)] w-full overflow-hidden rounded-card bg-deep">
          {frames.map((frame, index) => (
            <div
              key={frame.id}
              data-story-frame
              style={{ zIndex: index }}
              className="absolute inset-0 overflow-hidden"
            >
              <Image
                src={frame.image}
                alt=""
                fill
                sizes="(min-width: 1400px) 560px, 40vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
      <div data-story-list className="relative lg:col-span-7">
        <span
          aria-hidden="true"
          data-story-spine
          className="absolute inset-y-0 start-[0.9375rem] hidden w-0.5 origin-top bg-linear-to-b from-signal-deep to-signal lg:block"
        />
        {children}
      </div>
    </div>
  );
}
