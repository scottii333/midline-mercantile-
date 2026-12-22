import Image from "next/image";

import type { Activity } from "@/content/home";
import type { Photo } from "@/content/media";
import type { Locale } from "@/lib/i18n/config";

type ActivityItemProps = {
  activity: Activity;
  index: number;
  photo: Photo;
  locale: Locale;
};

/**
 * One activity. On mobile and under reduced motion it carries its own photo; on desktop the
 * pinned frame beside the list shows the photo instead (see ActivityStory).
 */
export function ActivityItem({ activity, index, photo, locale }: ActivityItemProps) {
  return (
    <li
      data-story-item
      className="group/item relative border-t border-silver py-10 first:border-t-0 first:pt-0 lg:flex lg:min-h-[80dvh] lg:flex-col lg:justify-center lg:ps-16"
    >
      <span
        aria-hidden="true"
        className="absolute start-0 top-10 hidden size-8 place-items-center rounded-full border-2 border-signal-deep bg-bone text-eyebrow font-semibold text-signal-deep group-first/item:top-0 lg:grid"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div
        data-reveal="rise"
        className="relative mb-6 aspect-4/3 overflow-hidden rounded-card lg:hidden motion-reduce:lg:mb-6 motion-reduce:lg:block"
      >
        <Image
          src={photo.image}
          alt={photo.alt[locale]}
          fill
          sizes="(min-width: 640px) 90vw, 100vw"
          className="object-cover"
        />
      </div>
      <div data-reveal>
        <span
          className="block text-eyebrow font-semibold text-signal-deep lg:hidden"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="mt-3 text-headline font-semibold text-balance">{activity.title}</h3>
        <p className="mt-4 max-w-[36ch] text-lede text-slate-mute">{activity.line}</p>
      </div>
      <ul data-reveal="rise" className="mt-6 flex flex-wrap gap-2">
        {activity.points.map((point) => (
          <li
            key={point}
            className="rounded-chip border border-silver bg-paper px-4 py-1.5 text-base text-ink"
          >
            {point}
          </li>
        ))}
      </ul>
    </li>
  );
}
