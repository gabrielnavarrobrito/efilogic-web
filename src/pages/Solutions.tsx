// Cada página exporta su componente y la función head que usan las rutas de
// los dos idiomas (src/routes y src/routes/en).
/* eslint-disable react-refresh/only-export-components */
import { SLOTS } from "@/content/images";
import { EditorialImage, PageHero, PrimaryCTA, Reveal } from "@/components/site/primitives";
import { FaqList } from "@/components/site/blocks";
import { faqLd, seo } from "@/lib/seo";
import { contentFor, localizePath, useContent, type Lang } from "@/lib/i18n";

export function solutionsHead(lang: Lang) {
  const { ENTITY, FAQ, PAGE_META, SERVICES_INTRO, SOLUTIONS } = contentFor(lang);
  const path = localizePath("/servicios-ffe", lang);
  return seo({
    title: PAGE_META.solutions.title,
    description: SERVICES_INTRO.lead,
    path,
    lang,
    crumbs: [{ name: PAGE_META.solutions.crumb, path }],
    jsonLd: [
      ...SOLUTIONS.map((s) => ({
        "@context": "https://schema.org",
        "@type": "Service",
        name: s.title,
        description: s.short,
        serviceType: PAGE_META.solutions.serviceType,
        provider: { "@type": "Organization", name: "Efilogic", description: ENTITY },
      })),
      faqLd(FAQ),
    ],
  });
}

// Tamaños variados: cada fila suma 12 columnas y alterna ancha y estrecha.
const SOLUTIONS_LAYOUT = [
  { span: "md:col-span-7", ratio: "4/3" },
  { span: "md:col-span-5", ratio: "4/5" },
  { span: "md:col-span-5", ratio: "4/5" },
  { span: "md:col-span-7", ratio: "4/3" },
  { span: "md:col-span-7", ratio: "4/3" },
  { span: "md:col-span-5", ratio: "4/5" },
];

export function SolutionsPage() {
  const { FAQ, SERVICES_INTRO, SOLUTIONS, UI } = useContent();
  return (
    <>
      <PageHero title={SERVICES_INTRO.title} />
      <section className="bg-blanco section-y">
        <div className="wrap grid gap-x-6 gap-y-14 md:grid-cols-12">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.slug} className={SOLUTIONS_LAYOUT[i]!.span}>
              <div id={s.slug} className="scroll-mt-24">
                <EditorialImage
                  alt={UI.solutionAlt(s.title)}
                  ratio={SOLUTIONS_LAYOUT[i]!.ratio}
                  slot={SLOTS.servicios(s.slug)}
                />
                <p className="t-eyebrow mt-5">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="t-h3 mt-2">{s.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed">{s.short}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li key={p} className="tag bg-crema">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-blanco">
        <div className="wrap flex justify-center py-14 md:py-20">
          <PrimaryCTA />
        </div>
      </section>
      <section className="bg-blanco section-y">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <h2 className="t-h2 md:col-span-4">{UI.faqTitle}</h2>
          <div className="md:col-span-7 md:col-start-6">
            <FaqList items={FAQ} />
          </div>
        </div>
      </section>
    </>
  );
}
