import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { COMPANY } from "@/content/company";
import { SUPPLIERS } from "@/content/home";
import { getLocale } from "@/lib/i18n/locale";

const NAME = "text-headline font-semibold whitespace-nowrap";

function SupplierRow({ isCopy = false }: { isCopy?: boolean }) {
  return (
    <ul
      aria-hidden={isCopy ? "true" : undefined}
      className="flex shrink-0 items-center gap-10 pe-10"
    >
      {COMPANY.suppliers.map((name) => (
        <li key={name} className="flex items-center gap-10">
          <span className={NAME}>{name}</span>
          <span aria-hidden="true" className="size-3 shrink-0 bg-signal" />
        </li>
      ))}
    </ul>
  );
}

/** The five partner makers as plain names in a slow loop. A wrapped static list under reduced motion. */
export async function SuppliersSection() {
  const locale = await getLocale();
  const { eyebrow, title, note } = SUPPLIERS[locale];
  return (
    <section
      id="suppliers"
      aria-labelledby="suppliers-title"
      className="border-y border-sand bg-sand/50 py-20 lg:py-32"
    >
      <Reveal>
        <Container>
          <div data-reveal className="max-w-3xl">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 id="suppliers-title" className="mt-4 text-headline font-semibold text-balance">
              {title}
            </h2>
            <p className="mt-4 text-lede text-slate-mute">{note}</p>
          </div>
          <div data-reveal="rise" className="mt-12 overflow-hidden lg:mt-16" dir="ltr">
            <div className="flex w-max animate-marquee motion-reduce:hidden">
              <SupplierRow />
              <SupplierRow isCopy />
            </div>
            <div className="hidden motion-reduce:block">
              <ul className="flex flex-wrap gap-x-10 gap-y-4">
                {COMPANY.suppliers.map((name) => (
                  <li key={name} className={NAME}>
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
