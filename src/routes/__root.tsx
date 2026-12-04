import {
  Outlet,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { Footer, Header } from "@/components/site/Layout";
import { NotFound } from "@/components/site/NotFound";
import { ORGANIZATION_LD, WEBSITE_LD } from "@/lib/seo";
import { useContent, useLang } from "@/lib/i18n";

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <section className="wrap section-y">
      <h1 className="t-h2">Esta página no se ha cargado</h1>
      <p className="mt-4 measure">
        Algo ha fallado. Puedes intentarlo de nuevo o volver al inicio.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="btn-link"
        >
          Intentar de nuevo
        </button>
        <a href="/" className="link-text self-center">
          Volver al inicio
        </a>
      </div>
    </section>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#1b1f29" },
      { name: "color-scheme", content: "light" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Efilogic" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      // ?v=2: obliga a los navegadores que guardaron un icono antiguo a pedirlo de nuevo.
      { rel: "icon", type: "image/png", sizes: "128x128", href: "/favicon.png?v=2" },
      { rel: "icon", sizes: "any", href: "/favicon.ico?v=2" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=2" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ORGANIZATION_LD) },
      { type: "application/ld+json", children: JSON.stringify(WEBSITE_LD) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const lang = useLang();
  return (
    <html lang={lang}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { UI } = useContent();
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-blanco focus:p-3"
      >
        {UI.skipToContent}
      </a>
      <Header />
      <main id="contenido">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
