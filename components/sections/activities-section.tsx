import { ActivityStory, type StoryFrame } from "@/components/motion/activity-story";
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

/** The four activities as a sticky photo story: the photo stays, the text scrolls past it. */
export async function ActivitiesSection() {
  const locale = await getLocale();
  const { eyebrow, title, items } = ACTIVITIES[locale];
  const frames: StoryFrame[] = items.map((item) => ({
    id: item.id,
    image: ACTIVITY_PHOTOS[item.id].image,
  }));
  return (
    <section
      id="activities"
      aria-labelledby="activities-title"
      className="bg-sand px-3 py-3 lg:px-8"
    >
      <div className="shape-sharp rounded-band bg-paper py-20 lg:py-32">
        <Reveal>
          <Container>
            <div data-reveal>
              <Eyebrow>{eyebrow}</Eyebrow>
              <h2 id="activities-title" className="mt-4 text-headline font-semibold">
                {title}
              </h2>
            </div>
            <div className="mt-12 lg:mt-20">
              <ActivityStory frames={frames}>
                <ol>
                  {items.map((activity, index) => (
                    <ActivityItem
                      key={activity.id}
                      activity={activity}
                      index={index}
                      photo={ACTIVITY_PHOTOS[activity.id]}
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
