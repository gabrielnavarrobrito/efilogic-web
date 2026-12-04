// Textos de cada idioma. site.ts (español) es la referencia; site.en.ts debe
// tener exactamente las mismas claves y forma, y TypeScript lo comprueba aquí.
import * as es from "./site";
import * as en from "./site.en";

// Los textos se comparan por forma, no por su valor literal.
type Widen<T> = T extends string
  ? string
  : T extends (...args: infer A) => infer R
    ? (...args: A) => Widen<R>
    : T extends readonly (infer U)[]
      ? Widen<U>[]
      : T extends object
        ? { [K in keyof T]: Widen<T[K]> }
        : T;

type Es = typeof es;
export type Content = Widen<
  Pick<
    Es,
    | "TAGLINE"
    | "HERO_SUBTITLE"
    | "ENTITY"
    | "CTA_LABEL"
    | "HOME_INTRO"
    | "SOLUTIONS"
    | "MENU"
    | "SEARCH_PAGES"
    | "SEDE"
    | "SEDE_CHINA"
    | "LEGAL_LINKS"
    | "LEGAL_PAGES"
    | "SERVICES_INTRO"
    | "PROCESS_INTRO"
    | "PROCESS"
    | "PROJECTS"
    | "RESOURCES"
    | "FAQ"
    | "PERFILES"
    | "ABOUT"
    | "PAGE_META"
    | "UI"
  >
>;

export const CONTENT: Record<"es" | "en", Content> = { es, en };
