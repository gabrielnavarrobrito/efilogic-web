// Carga los tipos de TanStack Start (rutas con handlers de servidor).
import type {} from "@tanstack/react-start";
import { createFileRoute } from "@tanstack/react-router";
import { PROJECTS, RESOURCES, SITE_URL } from "@/content/site";
import { localizePath } from "@/lib/i18n";

const STATIC = [
  "/",
  "/servicios-ffe",
  "/proyectos",
  "/sobre-efilogic",
  "/recursos",
  "/contacto",
  "/aviso-legal",
  "/politica-de-privacidad",
  "/politica-de-cookies",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const origin = SITE_URL;
        const esPaths = [
          ...STATIC,
          ...PROJECTS.map((p) => `/proyectos/${p.slug}`),
          ...RESOURCES.map((r) => `/recursos/${r.slug}`),
        ];
        // Cada página en español y en inglés.
        const paths = [...esPaths, ...esPaths.map((p) => localizePath(p, "en"))];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
          .map((p) => `  <url><loc>${origin}${p}</loc></url>`)
          .join("\n")}\n</urlset>\n`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
