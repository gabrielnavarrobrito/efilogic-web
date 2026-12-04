import { ENTITY, SITE_URL } from "@/content/site";
import { localizePath, spanishPath, type Lang } from "@/lib/i18n";

const abs = (path: string) => `${SITE_URL}${path}`;

type Crumb = { name: string; path: string };

export function seo({
  title,
  description,
  path,
  type = "website",
  crumbs,
  jsonLd = [],
  lang = "es",
  alternates = true,
}: {
  title: string;
  description: string;
  /** Ruta de esta página en su idioma ("/proyectos" o "/en/projects"). */
  path: string;
  lang?: Lang;
  /** false si la página solo existe en un idioma. */
  alternates?: boolean;
  type?: string;
  crumbs?: Crumb[];
  jsonLd?: object[];
}) {
  const scripts: object[] = [...jsonLd];
  if (crumbs) {
    scripts.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: lang === "en" ? "Home" : "Inicio", path: localizePath("/", lang) },
        ...crumbs,
      ].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: abs(c.path),
      })),
    });
  }
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: abs(path) },
      { property: "og:locale", content: lang === "en" ? "en_GB" : "es_ES" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: abs(path) },
      // Misma página en el otro idioma (Google muestra la de cada usuario).
      ...(alternates
        ? [
            { rel: "alternate", hrefLang: "es", href: abs(spanishPath(path)) },
            { rel: "alternate", hrefLang: "en", href: abs(localizePath(spanishPath(path), "en")) },
            { rel: "alternate", hrefLang: "x-default", href: abs(spanishPath(path)) },
          ]
        : []),
    ],
    scripts: scripts.map((s) => ({ type: "application/ld+json", children: JSON.stringify(s) })),
  };
}

export const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Efilogic",
  url: SITE_URL,
  description: ENTITY,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Las Palmas de Gran Canaria",
    addressRegion: "Canarias",
    addressCountry: "ES",
  },
  areaServed: "Internacional",
  knowsAbout: ["FF&E hotelero", "Equipamiento contract", "Instalación de mobiliario hotelero"],
};

// Nombre del sitio para Google (el que aparece encima del resultado).
export const WEBSITE_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Efilogic",
  url: `${SITE_URL}/`,
};

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
