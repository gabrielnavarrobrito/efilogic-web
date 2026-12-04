// Cada página exporta su componente y la función head que usan las rutas de
// los dos idiomas (src/routes y src/routes/en).
/* eslint-disable react-refresh/only-export-components */
import { notFound, Link } from "@tanstack/react-router";
import type { Resource } from "@/content/site";
import { SLOTS } from "@/content/images";
import { EditorialImage, PageHero, PrimaryCTA } from "@/components/site/primitives";
import { seo } from "@/lib/seo";
import { contentFor, localizePath, useContent, type Lang } from "@/lib/i18n";

export function loadResource(lang: Lang, slug: string) {
  const resource = contentFor(lang).RESOURCES.find((r) => r.slug === slug);
  if (!resource) throw notFound();
  return { resource };
}

export function resourceHead(lang: Lang, resource: Resource | undefined, slug: string) {
  const { PAGE_META } = contentFor(lang);
  if (!resource)
    return {
      meta: [{ title: PAGE_META.resources.notFound }, { name: "robots", content: "noindex" }],
    };
  const path = localizePath(`/recursos/${slug}`, lang);
  return seo({
    title: `${resource.title} | Efilogic`,
    description: resource.excerpt,
    path,
    lang,
    type: "article",
    crumbs: [
      { name: PAGE_META.resources.crumb, path: localizePath("/recursos", lang) },
      { name: resource.title, path },
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: resource.title,
        description: resource.excerpt,
        datePublished: resource.date,
        inLanguage: lang === "en" ? "en-GB" : "es-ES",
        author: { "@type": "Organization", name: "Efilogic" },
        publisher: { "@type": "Organization", name: "Efilogic" },
      },
    ],
  });
}

export function ResourcePage({ resource: r }: { resource: Resource }) {
  const { UI, path } = useContent();
  return (
    <>
      <article>
        <PageHero title={r.title} />
        <div className="wrap section-y grid gap-16 md:grid-cols-12">
          <div className="space-y-6 md:col-span-7">
            {r.body.map((p, i) => (
              <p key={i} className={i === 0 ? "t-lead" : ""}>
                {p}
              </p>
            ))}
            <div className="flex flex-wrap items-center gap-8 pt-10">
              <PrimaryCTA />
              <Link to={path("/recursos")} className="link-text font-medium">
                {UI.moreResources}
              </Link>
            </div>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <EditorialImage
              alt={UI.resourceAlt(r.title)}
              ratio="4/5"
              slot={SLOTS.recursos(r.slug)}
            />
          </div>
        </div>
      </article>
    </>
  );
}
