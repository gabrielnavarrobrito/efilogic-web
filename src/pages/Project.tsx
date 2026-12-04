// Cada página exporta su componente y la función head que usan las rutas de
// los dos idiomas (src/routes y src/routes/en).
/* eslint-disable react-refresh/only-export-components */
import { notFound } from "@tanstack/react-router";
import { SLOTS, getFolderImages, getSlotImage } from "@/content/images";
import type { CaseStudy } from "@/content/site";
import { EditorialImage, PrimaryCTA, Stat } from "@/components/site/primitives";
import { seo } from "@/lib/seo";
import { contentFor, localizePath, useContent, type Lang } from "@/lib/i18n";
import { ProjectsFeed } from "@/components/site/ProjectsFeed";

const FIXED = ["habitacion", "detalle", "zonaComun", "restaurante"] as const;

export function loadProject(lang: Lang, slug: string) {
  const project = contentFor(lang).PROJECTS.find((p) => p.slug === slug);
  if (!project) throw notFound();
  return { project };
}

export function projectHead(lang: Lang, project: CaseStudy | undefined, slug: string) {
  const { PAGE_META } = contentFor(lang);
  if (!project)
    return {
      meta: [{ title: PAGE_META.projects.notFound }, { name: "robots", content: "noindex" }],
    };
  const path = localizePath(`/proyectos/${slug}`, lang);
  return seo({
    title: PAGE_META.projects.projectTitle(project.name),
    description: project.summary,
    path,
    lang,
    type: "article",
    crumbs: [
      { name: PAGE_META.projects.crumb, path: localizePath("/proyectos", lang) },
      { name: project.name, path },
    ],
  });
}

export function ProjectPage({ project: c }: { project: CaseStudy }) {
  const { UI } = useContent();
  const slots = SLOTS.proyectos(c.slug);
  const heroSrc = getSlotImage(slots.hero);
  // Galería: primero los huecos fijos que tengan foto, después la carpeta galeria/.
  const gallery = [
    ...FIXED.flatMap((key) => {
      const src = getSlotImage(slots[key]);
      return src ? [{ src, alt: UI.photoOf(UI.galleryLabels[key], c.name) }] : [];
    }),
    ...getFolderImages(slots.galeria).map((img) => ({
      src: img.url,
      alt: `${c.name}: ${c.photoAlts?.[img.key.split("/").pop() ?? ""] ?? altFromFile(img.key)}`,
    })),
  ];
  return (
    <>
      {/* Foto a sangre como en la portada, con el nombre y el resumen abajo a la izquierda. */}
      {/* La foto es fixed (quieta en pantalla) y el clip-path de la sección la
          recorta: el título y la página suben por encima sin que la foto se
          mueva. Todo en CSS, sin JavaScript, para que no tiemble al hacer scroll. */}
      <section className="home-hero relative isolate overflow-hidden bg-grafito text-blanco [clip-path:inset(0)]">
        <div className="home-hero fixed inset-x-0 top-0 -z-10 will-change-transform">
          {heroSrc && (
            <img
              src={heroSrc}
              alt={UI.projectHeroAlt(c.name, c.location)}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div aria-hidden className="hero-shade-soft absolute inset-0" />
          <div aria-hidden className="hero-vignette absolute inset-0" />
        </div>
        <div className="wrap flex h-full flex-col justify-end pb-10 pt-28 md:pb-16 md:pt-48">
          <div className="hero-rise flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between md:gap-10">
            <h1 className="max-w-[760px] text-[28px] font-medium leading-[1.12] sm:text-[38px] md:text-[46px] lg:text-[56px]">
              {c.name}
            </h1>
            <p className="shrink-0 text-[15px] font-medium lg:text-[17px]">{c.location}</p>
          </div>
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
          <h2 className="t-h2">{UI.gallery}</h2>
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
              {FIXED.map((key, i) => (
                <EditorialImage
                  key={key}
                  className={i % 3 === 0 ? "md:col-span-7" : "md:col-span-5"}
                  alt={UI.photoOf(UI.galleryLabels[key], c.name)}
                  ratio={i % 3 === 0 ? "4/3" : "4/5"}
                  slot={slots[key]}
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
