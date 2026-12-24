import Image from "next/image";
import type { CSSProperties } from "react";

import { QuoteLink } from "@/components/sections/quote-link";
import type { Activity } from "@/content/home";
import type { Photo } from "@/content/media";
import type { Locale } from "@/lib/i18n/config";

type ActivityItemProps = {
  activity: Activity;
  index: number;
  photo: Photo;
  quote: string;
  locale: Locale;
};

/**
 * One activity panel: a title bar, a large photo and what it covers. On a large screen the panels
 * stick under each other's title bars, so the titles gather into an index while each photo gets the
 * whole screen. Every panel ends at the same line, so the stack leaves the screen as one.
 */
export function ActivityItem({ activity, index, photo, quote, locale }: ActivityItemProps) {
  return (
    <li
      data-story-item
      style={{ "--i": index } as CSSProperties}
      className="border-t border-silver bg-paper [--tab:4.5rem] deck:sticky deck:top-[calc(4rem+var(--i)*var(--tab))] deck:flex deck:h-[calc(100dvh-5rem-var(--i)*var(--tab))] deck:flex-col"
    >
      <div className="flex flex-col gap-1 py-5 lg:flex-row lg:items-baseline lg:justify-between lg:gap-8 deck:h-(--tab) deck:shrink-0 deck:items-center deck:py-0">
        <h3 className="text-title font-semibold">{activity.title}</h3>
        <p className="hidden text-base text-slate-mute lg:block lg:text-end">{activity.line}</p>
      </div>
      <div
        data-story-body
        className="grid gap-6 pb-12 lg:grid-cols-12 lg:gap-8 deck:min-h-0 deck:flex-1 deck:pb-6"
      >
        <div className="relative aspect-4/3 overflow-hidden rounded-card sm:aspect-16/9 lg:col-span-8 lg:aspect-auto lg:min-h-112 deck:min-h-0">
          <div data-story-photo className="absolute inset-0">
            <Image
              src={photo.image}
              alt={photo.alt[locale]}
              fill
              sizes="(min-width: 1400px) 880px, (min-width: 1024px) 64vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-6 lg:col-span-4">
          <ul data-reveal="rise" className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
            {activity.points.map((point) => (
              <li
                key={point}
                className="border-b border-silver py-3 text-base font-medium lg:text-lede lg:first:pt-0 xl:py-4"
              >
                {point}
              </li>
            ))}
          </ul>
          <QuoteLink
            interest={activity.id}
            label={quote}
            subject={activity.title}
            className="w-full"
          />
        </div>
      </div>
    </li>
  );
}
