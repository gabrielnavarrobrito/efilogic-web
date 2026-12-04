// Cada página exporta su componente y la función head que usan las rutas de
// los dos idiomas (src/routes y src/routes/en).
/* eslint-disable react-refresh/only-export-components */
import { PageHero } from "@/components/site/primitives";
import { FaqList, ResourceCard } from "@/components/site/blocks";
import { faqLd, seo } from "@/lib/seo";
import { contentFor, localizePath, useContent, type Lang } from "@/lib/i18n";

export function resourcesHead(lang: Lang) {
  const { FAQ, PAGE_META } = contentFor(lang);
  const path = localizePath("/recursos", lang);
  return seo({
    title: PAGE_META.resources.title,
    description: PAGE_META.resources.description,
    path,
    lang,
    crumbs: [{ name: PAGE_META.resources.crumb, path }],
    jsonLd: [faqLd(FAQ)],
  });
}

export function ResourcesPage() {
  const { FAQ, RESOURCES, UI } = useContent();
  return (
    <>
      <PageHero title={UI.resourcesTitle} />
      <section className="bg-blanco section-y">
        <div className="wrap grid gap-6 md:grid-cols-3">
          {RESOURCES.map((r) => (
            <ResourceCard key={r.slug} r={r} />
          ))}
        </div>
      </section>
      <section className="bg-crema section-y">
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
