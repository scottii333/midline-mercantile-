import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { COMPANY } from "@/content/company";
import { SUPPLIERS } from "@/content/home";
import { getLocale } from "@/lib/i18n/locale";

const PILL =
  "inline-flex rounded-chip border border-silver bg-paper px-8 py-3 text-title font-semibold whitespace-nowrap shadow-card";

function SupplierRow({ isCopy = false }: { isCopy?: boolean }) {
  return (
    <ul
      aria-hidden={isCopy ? "true" : undefined}
      className="relative flex shrink-0 items-center gap-6 pe-6"
    >
      {COMPANY.suppliers.map((name) => (
        <li key={name} className="flex items-center gap-6">
          <span className={PILL}>{name}</span>
          <span
            aria-hidden="true"
            className="size-3 shrink-0 rounded-chip bg-signal ring-4 ring-mist"
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * The five partner makers as pills threaded on one line, the "midline", in a slow loop that
 * pauses on hover. A wrapped static list of pills under reduced motion.
 */
export async function SuppliersSection() {
  const locale = await getLocale();
  const { eyebrow, title, note } = SUPPLIERS[locale];
  return (
    <section id="suppliers" aria-labelledby="suppliers-title" className="bg-bone px-3 py-3 lg:px-8">
      <div className="shape-sharp relative isolate overflow-hidden rounded-band bg-linear-to-b from-mist to-paper py-20 lg:py-32">
        <div aria-hidden="true" className="absolute inset-0 -z-10 hex-field-light opacity-15" />
        <Reveal>
          <Container>
            <div data-reveal className="max-w-3xl">
              <Eyebrow>{eyebrow}</Eyebrow>
              <h2 id="suppliers-title" className="mt-4 text-headline font-semibold text-balance">
                {title}
              </h2>
              <p className="mt-4 text-lede text-slate-mute">{note}</p>
            </div>
            <div
              data-reveal="rise"
              className="mt-12 overflow-hidden mask-[linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] py-6 lg:mt-16"
              dir="ltr"
            >
              <div className="relative flex w-max animate-marquee hover:paused motion-reduce:hidden">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-linear-to-r from-silver via-signal to-silver"
                />
                <SupplierRow />
                <SupplierRow isCopy />
              </div>
              <div className="hidden motion-reduce:block">
                <ul className="flex flex-wrap gap-4">
                  {COMPANY.suppliers.map((name) => (
                    <li key={name} className={PILL}>
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </Reveal>
      </div>
    </section>
  );
}
