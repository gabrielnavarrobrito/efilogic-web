import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { CaseStudy } from "@/content/site";
import { useContent } from "@/lib/i18n";
import { SLOTS, getFolderImages, getSlotImage } from "@/content/images";

type FeedPhoto = { src: string; slug: string; name: string; location: string };

const BATCH = 12;

/** Todas las fotos de un proyecto: portada, huecos fijos y carpeta galeria/. */
function projectPhotos(slug: string): string[] {
  const slots = SLOTS.proyectos(slug);
  const urls = [
    getSlotImage(slots.hero),
    getSlotImage(slots.habitacion),
    getSlotImage(slots.detalle),
    getSlotImage(slots.zonaComun),
    getSlotImage(slots.restaurante),
    ...getFolderImages(slots.galeria).map((img) => img.url),
  ].filter((u): u is string => Boolean(u));
  return [...new Set(urls)];
}

/**
 * Fotos del resto de proyectos, empezando por el siguiente en la lista y
 * alternando proyecto a proyecto (una foto de cada uno por vuelta) para que
 * el muro no se quede mucho rato en el mismo hotel.
 */
function feedFor(PROJECTS: CaseStudy[], currentSlug: string): FeedPhoto[] {
  const start = PROJECTS.findIndex((p) => p.slug === currentSlug);
  const others = [...PROJECTS.slice(start + 1), ...PROJECTS.slice(0, Math.max(start, 0))];
  const lists = others.map((p) =>
    projectPhotos(p.slug).map((src) => ({ src, slug: p.slug, name: p.name, location: p.location })),
  );
  const feed: FeedPhoto[] = [];
  const seen = new Set<string>();
  for (let round = 0; lists.some((l) => l.length > round); round++) {
    for (const list of lists) {
      const photo = list[round];
      if (photo && !seen.has(photo.src)) {
        seen.add(photo.src);
        feed.push(photo);
      }
    }
  }
  return feed;
}

/**
 * Muro de fotos de los demás proyectos, al final de cada ficha. Se van
 * cargando más fotos al bajar; cada foto lleva a su proyecto.
 */
export function ProjectsFeed({ currentSlug }: { currentSlug: string }) {
  const { PROJECTS, UI, path } = useContent();
  const feed = feedFor(PROJECTS, currentSlug);
  const [count, setCount] = useState(BATCH);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinel.current;
    if (!el || count >= feed.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setCount((c) => c + BATCH);
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [count, feed.length]);

  if (!feed.length) return null;

  return (
    <section className="bg-blanco section-y" aria-labelledby="mas-proyectos">
      <div className="wrap">
        <h2 id="mas-proyectos" className="t-h2">
          {UI.moreProjects}
        </h2>
        {/* Rejilla de huecos fijos: cada foto tiene su sitio antes de cargar,
            así nada se recoloca mientras van llegando. */}
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {feed.slice(0, count).map((photo) => (
            <li key={photo.src}>
              <Link
                to={path(`/proyectos/${photo.slug}`)}
                className="group relative block aspect-[4/3] overflow-hidden bg-crema"
              >
                <FeedImage src={photo.src} alt={`${photo.name}, ${photo.location}`} />
              </Link>
            </li>
          ))}
        </ul>
        <div ref={sentinel} aria-hidden />
      </div>
    </section>
  );
}

/** Foto del muro: aparece con un fundido suave cuando termina de cargar. */
function FeedImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  // Si ya estaba en caché, puede haber cargado antes de que React la vea.
  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);
  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 group-hover:scale-[1.03] ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
