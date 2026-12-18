import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { useEffect, useState, type FocusEvent } from "react";
import { Logo } from "./Logo";
import { LANG_NAMES, SOCIALS, type MenuLink } from "@/content/site";
import { LANGS, spanishPath, switchLangPath, useContent, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// Desplegables de escritorio: qué enlaces muestra cada uno (por la ruta del
// menú, igual en los dos idiomas) y cuántos van por columna. Las columnas se
// rellenan de arriba abajo.
function useMegaMenus(): Record<string, { items: MenuLink[]; perColumn: number }> {
  const { MENU, PROJECTS } = useContent();
  return {
    "/servicios-ffe": {
      items: MENU.find((m) => m.to === "/servicios-ffe")?.children ?? [],
      perColumn: 2,
    },
    "/sobre-efilogic": {
      items: MENU.find((m) => m.to === "/sobre-efilogic")?.children ?? [],
      perColumn: 1,
    },
    "/proyectos": {
      items: PROJECTS.map((p) => ({ label: p.name, to: `/proyectos/${p.slug}` })),
      // Tres por columna; si hay más de 12 proyectos, se alargan las columnas
      // para no pasar de cuatro.
      perColumn: Math.max(3, Math.ceil(PROJECTS.length / 4)),
    },
  };
}

function toColumns<T>(items: T[], perColumn: number): T[][] {
  const cols: T[][] = [];
  for (let i = 0; i < items.length; i += perColumn) cols.push(items.slice(i, i + perColumn));
  return cols;
}

export function Header() {
  const { MENU, SEARCH_PAGES, UI, lang, path } = useContent();
  const MEGA_MENUS = useMegaMenus();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  // Desplegable de escritorio abierto (por etiqueta): el header toma su color.
  const [mega, setMega] = useState<string | null>(null);
  const megaOpen = mega !== null;
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Páginas con foto a sangre arriba (portada y fichas de proyecto): el header
  // flota transparente sobre la foto hasta que se hace scroll.
  const overHero =
    pathname === "/" ||
    pathname === "/en" ||
    /^(\/en\/projects|\/proyectos)\/[^/]+$/.test(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
    setMega(null);
  }, [pathname]);

  const closeMega = () => {
    setMega(null);
    (document.activeElement as HTMLElement | null)?.blur();
  };

  const transparent = overHero && !scrolled && !open && !searchOpen && !megaOpen;
  const results = SEARCH_PAGES.filter((p) =>
    p.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <header
      className={cn(
        "top-0 z-50 w-full transition-colors duration-300",
        overHero ? "fixed" : "sticky",
        // Aire por encima del header, salvo sobre foto a sangre al hacer scroll.
        !(overHero && scrolled) && "pt-4 md:pt-6",
        megaOpen
          ? "bg-grafito text-blanco"
          : transparent
            ? "bg-transparent text-blanco"
            : "bg-blanco text-grafito",
      )}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link to={path("/")} aria-label={UI.homeLabel} className="py-2">
          {/* En Contacto, el logotipo va en saffron (sobre fondo blanco). */}
          <Logo
            variant={
              transparent || megaOpen
                ? "white"
                : spanishPath(pathname) === "/contacto"
                  ? "saffron"
                  : "graphite"
            }
            className="h-10 md:h-11"
          />
        </Link>

        <nav aria-label={UI.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {MENU.map((m) => {
              const panel = MEGA_MENUS[m.to];
              const isOpen = mega === m.label;
              return (
                <li
                  key={m.label}
                  {...(panel
                    ? {
                        onMouseEnter: () => setMega(m.label),
                        onMouseLeave: () => setMega(null),
                        onFocus: () => setMega(m.label),
                        onBlur: (e: FocusEvent<HTMLLIElement>) => {
                          if (!e.currentTarget.contains(e.relatedTarget)) setMega(null);
                        },
                      }
                    : {})}
                >
                  <Link
                    to={path(m.to)}
                    onClick={closeMega}
                    className="flex items-center gap-1.5 py-6 text-[15px] font-semibold"
                  >
                    <span className={cn("draw-line", isOpen && "is-drawn")}>{m.label}</span>
                  </Link>
                  {panel && (
                    // Visibilidad por estado (no por :hover) para poder cerrarlo al
                    // pulsar un enlace aunque el ratón siga encima.
                    <div
                      className={cn(
                        "absolute inset-x-0 top-full bg-grafito text-blanco transition-opacity duration-300",
                        isOpen ? "visible opacity-100" : "invisible opacity-0",
                      )}
                    >
                      <div className="wrap flex gap-16 py-12">
                        <p className="w-48 shrink-0 border-r border-line-inverse pr-10 text-[15px] font-semibold">
                          {m.label}
                        </p>
                        <div className="grid flex-1 grid-cols-4 gap-x-12">
                          {toColumns(panel.items, panel.perColumn).map((col, ci) => (
                            <ul key={ci} className="space-y-5">
                              {col.map((c) => (
                                <li key={c.label}>
                                  <Link
                                    to={path(c.to)}
                                    {...(c.hash ? { hash: c.hash } : {})}
                                    onClick={closeMega}
                                    className="draw-line text-[17px] font-medium"
                                  >
                                    {c.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={UI.search}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((s) => !s)}
            className="flex h-11 w-11 cursor-pointer items-center justify-center"
          >
            {searchOpen ? <X strokeWidth={1.5} /> : <Search strokeWidth={1.5} />}
          </button>
          <div className="group relative">
            <button
              type="button"
              aria-label={UI.language}
              className="flex h-11 cursor-pointer items-center gap-1 px-2 text-[14px] font-semibold tracking-[0.06em]"
            >
              {lang.toUpperCase()} <ChevronDown strokeWidth={1.5} className="h-4 w-4" aria-hidden />
            </button>
            {/* Misma página en el otro idioma. */}
            <ul className="invisible absolute right-0 top-full w-40 border border-line bg-blanco py-2 text-grafito opacity-0 transition-opacity duration-300 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              {LANGS.map((l: Lang) => (
                <li key={l}>
                  <Link
                    to={switchLangPath(pathname, l)}
                    hrefLang={l}
                    lang={l}
                    aria-current={l === lang ? "true" : undefined}
                    className={cn(
                      "block px-5 py-2 text-[14px]",
                      l === lang ? "font-semibold" : "hover:text-ambar",
                    )}
                  >
                    {LANG_NAMES[l]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            className="flex h-11 w-11 cursor-pointer items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? UI.closeMenu : UI.openMenu}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="bg-blanco text-grafito">
          <div className="wrap py-8">
            <label htmlFor="buscar" className="t-eyebrow">
              {UI.searchLabel}
            </label>
            <input
              id="buscar"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="field text-[22px]"
              placeholder={UI.searchPlaceholder}
            />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((r) => (
                <li key={r.to}>
                  <Link to={path(r.to)} className="link-text text-[16px]">
                    {r.label}
                  </Link>
                </li>
              ))}
              {results.length === 0 && <li className="text-[16px]">{UI.noResults}</li>}
            </ul>
          </div>
        </div>
      )}

      {open && (
        <nav
          id="menu-movil"
          aria-label={UI.mobileNav}
          className="border-t border-line bg-blanco text-grafito lg:hidden"
        >
          <ul className="wrap flex flex-col py-6">
            {MENU.map((m) => (
              <li key={m.label} className="border-b border-line py-2">
                <Link to={path(m.to)} className="block py-3 text-[18px] font-semibold">
                  {m.label}
                </Link>
                {m.children && (
                  <ul className="pb-2 pl-4">
                    {m.children.map((c) => (
                      <li key={c.label}>
                        <Link
                          to={path(c.to)}
                          {...(c.hash ? { hash: c.hash } : {})}
                          className="block py-2 text-[16px]"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { LEGAL_LINKS, MENU, SEDE, SEDE_CHINA, TAGLINE, UI, path } = useContent();
  const contactItem = MENU.find((m) => m.to === "/contacto");
  const aboutItem = MENU.find((m) => m.to === "/sobre-efilogic")?.children?.find(
    (c) => c.to === "/sobre-efilogic" && !c.hash,
  );
  return (
    <footer className="relative isolate overflow-hidden bg-grafito text-blanco">
      <div className="wrap py-20 md:py-24">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo variant="white" className="h-10 md:h-12" />
            <p className="mt-8 max-w-sm text-[15px] leading-relaxed">{TAGLINE}.</p>
          </div>
          <address className="text-[15px] not-italic md:col-span-3">
            <p className="t-eyebrow mb-5">{UI.hqGranCanaria}</p>
            <p className="leading-relaxed">
              {SEDE.address[0]}
              <br />
              {SEDE.address[1]}
            </p>
          </address>
          <div className="text-[15px] md:col-span-3">
            <address className="not-italic">
              <p className="t-eyebrow mb-5">{UI.hqChina}</p>
              <p className="leading-relaxed">
                {SEDE_CHINA.address[0]}
                <br />
                {SEDE_CHINA.address[1]}
              </p>
            </address>
          </div>
          {/* Contacto: Sobre Efilogic, teléfono, email y redes. */}
          <nav aria-label={UI.footerNav} className="text-[15px] md:col-span-2">
            <p className="t-eyebrow mb-5">{contactItem?.label}</p>
            <ul className="space-y-3">
              {aboutItem && (
                <li>
                  <Link to={path(aboutItem.to)} className="draw-line">
                    {aboutItem.label}
                  </Link>
                </li>
              )}
              <li>
                <a href={SEDE.phoneHref} className="draw-line">
                  {UI.phonePrefix} {SEDE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SEDE.email}`} className="draw-line">
                  {SEDE.email}
                </a>
              </li>
            </ul>
            <ul className="mt-8 flex gap-5" aria-label={UI.socials}>
              {SOCIALS.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="block text-blanco transition-colors duration-300 hover:text-ambar"
                  >
                    <SocialIcon name={s.key} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-ambar pt-8 md:flex-row md:items-center">
          <p className="text-[13px]">{UI.copyright}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px]" aria-label={UI.legalInfo}>
            {LEGAL_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={path(l.to)} className="draw-line">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

/** Iconos de redes en línea (sin cargar nada de terceros). */
function SocialIcon({ name }: { name: "whatsapp" | "instagram" | "linkedin" }) {
  if (name === "whatsapp")
    return (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" aria-hidden fill="none">
        <path
          d="M3 21l1.35-4.6A9.25 9.25 0 1 1 7.7 19.75z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M9.05 7.1c.35-.15.75 0 .92.33l.95 1.95c.15.3.08.67-.17.9l-.68.62c.6 1.35 1.65 2.4 3 3l.62-.68c.23-.25.6-.32.9-.17l1.95.95c.33.17.48.57.33.92-.42 1-1.42 1.6-2.5 1.45-3.2-.45-5.75-3-6.2-6.2-.15-1.08.45-2.08 1.45-2.5z"
          fill="currentColor"
        />
      </svg>
    );
  if (name === "instagram")
    return (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" aria-hidden fill="none">
        <rect
          x="2.75"
          y="2.75"
          width="18.5"
          height="18.5"
          rx="5.25"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="12" cy="12" r="4.25" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.6" cy="6.4" r="1.25" fill="currentColor" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="h-[20px] w-[20px]" aria-hidden fill="currentColor">
      <rect x="1.5" y="8.25" width="4.6" height="14.25" />
      <circle cx="3.8" cy="4" r="2.6" />
      <path d="M9 8.25h4.4v2.1c.65-1.2 2.2-2.45 4.55-2.45 4.6 0 5.55 2.95 5.55 6.8v7.8h-4.6v-6.9c0-1.65-.05-3.75-2.3-3.75-2.3 0-2.65 1.8-2.65 3.65v7H9z" />
    </svg>
  );
}
