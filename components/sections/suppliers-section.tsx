import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { COMPANY } from "@/content/company";
import { SUPPLIERS } from "@/content/home";
import { getLocale } from "@/lib/i18n/locale";

/** The five partner makers as one large type list, all readable at once. Names only, never logos. */
export async function SuppliersSection() {
  const locale = await getLocale();
  const { eyebrow, title, note } = SUPPLIERS[locale];
  return (
    <section id="suppliers" aria-labelledby="suppliers-title" className="bg-bone px-3 py-3 lg:px-8">
      <div className="shape-sharp overflow-hidden rounded-band bg-mist py-16 lg:py-24">
        <Reveal>
          <Container>
            <div data-reveal className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
              <div className="lg:col-span-8">
                <Eyebrow>{eyebrow}</Eyebrow>
                <h2 id="suppliers-title" className="mt-4 text-title font-semibold text-balance">
                  {title}
                </h2>
              </div>
              <p className="text-lede text-slate-mute lg:col-span-4 lg:text-end">{note}</p>
            </div>
            <ul className="mt-10 lg:mt-14">
              {COMPANY.suppliers.map((name) => (
                <li key={name} className="relative py-4 lg:py-5">
                  <span
                    aria-hidden="true"
                    data-reveal="line"
                    className="absolute inset-x-0 top-0 h-px bg-signal-deep/40"
                  />
                  <span
                    data-reveal="side"
                    className="block font-sans text-maker font-semibold"
                    lang="en"
                  >
                    <bdi>{name}</bdi>
                  </span>
                </li>
              ))}
            </ul>
          </Container>
        </Reveal>
      </div>
    </section>
  );
}
