import { ActivityStory } from "@/components/motion/activity-story";
import { Reveal } from "@/components/motion/reveal";
import { ActivityItem } from "@/components/sections/activity-item";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ACTIVITIES, type ActivityId } from "@/content/home";
import { PHOTOS, type Photo } from "@/content/media";
import { getLocale } from "@/lib/i18n/locale";

const ACTIVITY_PHOTOS: Record<ActivityId, Photo> = {
  equipment: PHOTOS.crane,
  trucks: PHOTOS.trucks,
  gypsum: PHOTOS.gypsum,
  glass: PHOTOS.glass,
};

/** The four activities as large photo panels that stack as you scroll, each with its own quote link. */
export async function ActivitiesSection() {
  const locale = await getLocale();
  const { eyebrow, title, quote, items } = ACTIVITIES[locale];
  return (
    <section
      id="activities"
      aria-labelledby="activities-title"
      className="bg-sand px-3 py-3 lg:px-8"
    >
      <div className="shape-sharp rounded-band bg-paper pt-16 pb-4 lg:pt-24 lg:pb-0">
        <Reveal>
          <Container>
            <div data-reveal>
              <Eyebrow>{eyebrow}</Eyebrow>
              <h2 id="activities-title" className="mt-4 text-headline font-semibold">
                {title}
              </h2>
            </div>
            <div className="mt-10 lg:mt-14">
              <ActivityStory>
                <ol>
                  {items.map((activity, index) => (
                    <ActivityItem
                      key={activity.id}
                      activity={activity}
                      index={index}
                      photo={ACTIVITY_PHOTOS[activity.id]}
                      quote={quote}
                      locale={locale}
                    />
                  ))}
                </ol>
              </ActivityStory>
            </div>
          </Container>
        </Reveal>
      </div>
    </section>
  );
}
