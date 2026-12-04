// Cada página exporta su componente y la función head que usan las rutas de
// los dos idiomas (src/routes y src/routes/en).
/* eslint-disable react-refresh/only-export-components */
import type { LEGAL_PAGES } from "@/content/site";
import { seo } from "@/lib/seo";
import { contentFor, localizePath, useContent, type Lang } from "@/lib/i18n";
import { PageHero } from "./primitives";

type LegalSlug = keyof typeof LEGAL_PAGES;

export function legalHead(lang: Lang, slug: LegalSlug) {
  const page = contentFor(lang).LEGAL_PAGES[slug];
  const path = localizePath(`/${slug}`, lang);
  return seo({
    title: `${page.title} | Efilogic`,
    description: page.description,
    path,
    lang,
    crumbs: [{ name: page.title, path }],
  });
}

/** Plantilla de las páginas legales (aviso legal, privacidad, cookies). */
export function LegalPage({ slug }: { slug: LegalSlug }) {
  const { LEGAL_PAGES, UI } = useContent();
  const page = LEGAL_PAGES[slug];
  return (
    <>
      <PageHero title={page.title} />
      <section className="bg-blanco pb-20 md:pb-28">
        <div className="wrap">
          <div className="max-w-3xl space-y-12">
            {page.sections.map((s) => (
              <div key={s.title} className="border-t border-grafito pt-6">
                <h2 className="t-h3">{s.title}</h2>
                <div className="mt-4 space-y-4 text-[16px] leading-relaxed">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
            <p className="t-eyebrow text-grafito/60">
              {UI.lastUpdated}{" "}
              <time dateTime={page.updated}>
                {new Date(page.updated).toLocaleDateString(UI.dateLocale, {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
