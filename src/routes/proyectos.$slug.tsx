import { createFileRoute, notFound } from "@tanstack/react-router";
import { PROJECTS } from "@/content/site";
import { SLOTS, getFolderImages, getSlotImage } from "@/content/images";

const FIXED = [
  { key: "habitacion", label: "Habitación" },
  { key: "detalle", label: "Detalle de materiales" },
  { key: "zonaComun", label: "Zona común" },
  { key: "restaurante", label: "Restaurante" },
] as const;
import { EditorialImage, PrimaryCTA, Stat } from "@/components/site/primitives";
import { seo } from "@/lib/seo";
import { ProjectsFeed } from "@/components/site/ProjectsFeed";

export const Route = createFileRoute("/proyectos/$slug")({
  loader: ({ params }) => {
    const project = PROJECTS.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? seo({
          title: `${loaderData.project.name} · Caso FF&E | Efilogic`,
          description: loaderData.project.summary,
          path: `/proyectos/${params.slug}`,
          type: "article",
          crumbs: [
            { name: "Proyectos", path: "/proyectos" },
            { name: loaderData.project.name, path: `/proyectos/${params.slug}` },
          ],
        })
      : {
          meta: [
            { title: "Proyecto no disponible | Efilogic" },
            { name: "robots", content: "noindex" },
          ],
        },
  component: Page,
});

function Page() {
  const { project: c } = Route.useLoaderData();
  const slots = SLOTS.proyectos(c.slug);
  const heroSrc = getSlotImage(slots.hero);
  // Galería: primero los huecos fijos que tengan foto, después la carpeta galeria/.
  const gallery = [
    ...FIXED.flatMap((f) => {
      const src = getSlotImage(slots[f.key]);
      return src ? [{ src, alt: `${f.label} de ${c.name}` }] : [];
    }),
    ...getFolderImages(slots.galeria).map((img) => ({
      src: img.url,
      alt: `${c.name}: ${c.photoAlts?.[img.key.split("/").pop() ?? ""] ?? altFromFile(img.key)}`,
    })),
  ];
  return (
    <>
      {/* Foto a sangre como en la portada, con el nombre y el resumen abajo a la izquierda. */}
      <section className="home-hero relative isolate overflow-hidden bg-grafito text-blanco">
        {heroSrc && (
          <img
            src={heroSrc}
            alt={`Vista general de ${c.name}, ${c.location}`}
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
        )}
        <div aria-hidden className="hero-shade-soft absolute inset-0 -z-10" />
        <div aria-hidden className="hero-vignette absolute inset-0 -z-10" />
        <div className="wrap flex h-full flex-col justify-end pb-10 pt-28 md:pb-16 md:pt-48">
          <h1 className="hero-rise max-w-[760px] text-[28px] font-medium leading-[1.12] sm:text-[38px] md:text-[46px] lg:text-[56px]">
            {c.name}
          </h1>
          <p
            className="hero-rise mt-6 max-w-[560px] text-[15px] font-medium leading-snug md:mt-8 lg:text-[17px]"
            style={{ animationDelay: "350ms" }}
          >
            {c.summary}
          </p>
        </div>
      </section>
      <section className="bg-blanco section-y">
        <div className="wrap grid gap-16 md:grid-cols-12">
          {/* Relato del proyecto, sin apartados. */}
          <div className="space-y-5 text-[16px] leading-relaxed md:col-span-7 md:text-[17px]">
            {c.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="grid content-start gap-6 md:col-span-3 md:col-start-10">
            {c.figures.map((f) => (
              <Stat key={f.label} {...f} compact />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-crema section-y">
        <div className="wrap">
          <h2 className="t-h2">Galería</h2>
          {gallery.length ? (
            <div className="mt-12 gap-6 md:columns-2">
              {gallery.map((img) => (
                <figure key={img.src} className="mb-6 break-inside-avoid">
                  <img src={img.src} alt={img.alt} loading="lazy" className="w-full" />
                </figure>
              ))}
            </div>
          ) : (
            // Sin fotos todavía: huecos de referencia para saber qué subir.
            <div className="mt-12 grid gap-6 md:grid-cols-12">
              {FIXED.map((f, i) => (
                <EditorialImage
                  key={f.key}
                  className={i % 3 === 0 ? "md:col-span-7" : "md:col-span-5"}
                  alt={`${f.label} de ${c.name}`}
                  ratio={i % 3 === 0 ? "4/3" : "4/5"}
                  slot={slots[f.key]}
                />
              ))}
            </div>
          )}
          <div className="mt-16">
            <PrimaryCTA />
          </div>
        </div>
      </section>
      {/* key: al pasar a otro proyecto, el muro vuelve a empezar. */}
      <ProjectsFeed key={c.slug} currentSlug={c.slug} />
    </>
  );
}

// "proyectos/x/galeria/01-terraza-vistas-mar" -> "terraza vistas mar"
function altFromFile(key: string) {
  return (key.split("/").pop() ?? "")
    .replace(/^\d+[-_]?/, "")
    .replace(/[-_]+/g, " ")
    .trim();
}
