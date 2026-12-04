// Idiomas de la web: español (raíz) e inglés (bajo /en, con URLs en inglés).
//
// Todas las rutas internas se escriben en español ("/proyectos/x") y se pasan
// por localizePath() para obtener la de cada idioma ("/en/projects/x").
import { useRouterState } from "@tanstack/react-router";
import { CONTENT, type Content } from "@/content/i18n";

export type Lang = "es" | "en";
export const LANGS: Lang[] = ["es", "en"];

/** Rutas en español → en inglés. Las fichas (/proyectos/x, /recursos/x) conservan el slug. */
const EN_PATHS: Record<string, string> = {
  "/": "/en",
  "/servicios-ffe": "/en/solutions",
  "/proyectos": "/en/projects",
  "/sobre-efilogic": "/en/about",
  "/recursos": "/en/resources",
  "/contacto": "/en/contact",
  "/aviso-legal": "/en/legal-notice",
  "/politica-de-privacidad": "/en/privacy-policy",
  "/politica-de-cookies": "/en/cookie-policy",
};
const ES_PATHS = Object.fromEntries(Object.entries(EN_PATHS).map(([es, en]) => [en, es]));
// Rutas con slug: prefijo en español → en inglés.
const PREFIXES: [string, string][] = [
  ["/proyectos/", "/en/projects/"],
  ["/recursos/", "/en/resources/"],
];

export function langFromPath(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";
}

/** Pasa una ruta en español al idioma indicado. */
export function localizePath(esPath: string, lang: Lang): string {
  if (lang === "es") return esPath;
  const clean = esPath.replace(/\/+$/, "") || "/";
  if (EN_PATHS[clean]) return EN_PATHS[clean];
  for (const [es, en] of PREFIXES) if (clean.startsWith(es)) return en + clean.slice(es.length);
  return clean;
}

/** Ruta en español equivalente a cualquier ruta del sitio (en el idioma que sea). */
export function spanishPath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (langFromPath(clean) === "es") return clean;
  if (ES_PATHS[clean]) return ES_PATHS[clean];
  for (const [es, en] of PREFIXES) if (clean.startsWith(en)) return es + clean.slice(en.length);
  return "/";
}

/** La misma página en otro idioma. */
export function switchLangPath(pathname: string, lang: Lang): string {
  return localizePath(spanishPath(pathname), lang);
}

export function useLang(): Lang {
  return useRouterState({ select: (s) => langFromPath(s.location.pathname) });
}

/** Textos del idioma de la página actual y un ayudante para sus enlaces. */
export function useContent(): Content & { lang: Lang; path: (esPath: string) => string } {
  const lang = useLang();
  return { ...CONTENT[lang], lang, path: (p: string) => localizePath(p, lang) };
}

export function contentFor(lang: Lang): Content {
  return CONTENT[lang];
}
