import { createFileRoute } from "@tanstack/react-router";
import { ENTITY, FAQ, SERVICES_INTRO, SOLUTIONS } from "@/content/site";
import { SLOTS } from "@/content/images";
import { EditorialImage, PageHero, PrimaryCTA, Reveal } from "@/components/site/primitives";
import { FaqList } from "@/components/site/blocks";
import { faqLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/servicios-ffe")({
  head: () =>
    seo({
      title: "Soluciones FF&E · Equipamiento hotelero a medida | Efilogic",
      description: SERVICES_INTRO.lead,
      path: "/servicios-ffe",
      crumbs: [{ name: "Soluciones", path: "/servicios-ffe" }],
      jsonLd: [
        ...SOLUTIONS.map((s) => ({
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.short,
          serviceType: "FF&E hotelero",
          provider: { "@type": "Organization", name: "Efilogic", description: ENTITY },
        })),
        faqLd(FAQ),
      ],
    }),
  component: Page,
});

// Tamaños variados: cada fila suma 12 columnas y alterna ancha y estrecha.
const SOLUTIONS_LAYOUT = [
  { span: "md:col-span-7", ratio: "4/3" },
  { span: "md:col-span-5", ratio: "4/5" },
  { span: "md:col-span-5", ratio: "4/5" },
  { span: "md:col-span-7", ratio: "4/3" },
  { span: "md:col-span-7", ratio: "4/3" },
  { span: "md:col-span-5", ratio: "4/5" },
];

function Page() {
  return (
    <>
      <PageHero title={SERVICES_INTRO.title} />
      <section className="bg-blanco section-y">
        <div className="wrap grid gap-x-6 gap-y-14 md:grid-cols-12">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.slug} className={SOLUTIONS_LAYOUT[i]!.span}>
              <div id={s.slug} className="scroll-mt-24">
                <EditorialImage
                  alt={`${s.title} en un hotel terminado`}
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
          <h2 className="t-h2 md:col-span-4">Preguntas frecuentes</h2>
          <div className="md:col-span-7 md:col-start-6">
            <FaqList items={FAQ} />
          </div>
        </div>
      </section>
    </>
  );
}
