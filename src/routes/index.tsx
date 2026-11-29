import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  ENTITY,
  HOME_INTRO,
  PROJECTS,
  SEDE,
  SOLUTIONS,
  TRUSTED_BRANDS,
  projectMeta,
} from "@/content/site";
import { ImageFeature, PrimaryCTA, Reveal } from "@/components/site/primitives";
import { BrandMark } from "@/components/site/blocks";
import { seo } from "@/lib/seo";
import { getSlotImage, SLOTS } from "@/content/images";
import heroVideo from "@/assets/home/hero.mp4";
import heroPoster from "@/assets/home/hero-poster.webp";
import aboutImage from "@/assets/home/lobby-lounge.webp";
import contactImage from "@/assets/images/proyectos/valentin-grand-park/galeria/05-terraza-entre-palmeras.webp";
import projectSercotelCanteras from "@/assets/home/proyecto-sercotel-canteras.webp";
import projectValentinSomni from "@/assets/home/proyecto-valentin-somni.webp";
import projectMeliaTrinidad from "@/assets/home/proyecto-melia-trinidad-peninsula.webp";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "Efilogic · FF&E y equipamiento hotelero",
      description: `Del diseño a la apertura. ${ENTITY}`,
      path: "/",
    }),
  component: Home,
});

function Home() {
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <section className="home-hero relative isolate overflow-hidden bg-grafito text-blanco">
        <HeroVideo />
        {/* Capa oscura sobre el vídeo: más contraste para el texto y un tono más sobrio. */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-grafito/45" />
        <div aria-hidden className="hero-shade absolute inset-0 -z-10" />
        <div aria-hidden className="hero-vignette absolute inset-0 -z-10" />
        <div className="wrap flex h-full flex-col justify-end pb-10 pt-28 md:pb-16 md:pt-48">
          <h1 className="hero-rise max-w-[680px] text-[28px] font-medium leading-[1.12] sm:text-[38px] md:text-[46px] lg:text-[56px]">
            Hacemos realidad la visión de tu proyecto.
          </h1>
          <p
            className="hero-rise mt-6 max-w-[520px] text-[15px] font-medium leading-snug md:mt-8 lg:text-[17px]"
            style={{ animationDelay: "350ms" }}
          >
            Partners estratégicos en equipamiento Contract y proyectos llave en mano.
          </p>
        </div>
      </section>

      <div className="pt-14 md:pt-20">
        <Reveal>
          <ImageFeature
            image={aboutImage}
            imageAlt="Lounge de hotel con mobiliario contract y luz natural"
            tag="Nosotros"
            title={HOME_INTRO.title}
            titleId="home-about"
            imageBelowOnMobile
          >
            {HOME_INTRO.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Link
              to="/sobre-efilogic"
              className="draw-group inline-flex items-center gap-3 text-[14px] font-semibold"
            >
              <span className="link-text">Sobre nosotros</span>{" "}
              <ArrowUpRight aria-hidden className="h-5 w-5 text-ambar" />
            </Link>
          </ImageFeature>
        </Reveal>
      </div>

      <Reveal>
        <SolutionsGrid />
      </Reveal>

      <Reveal>
        <ProjectsShowcase />
      </Reveal>

      <div className="pb-14 md:pb-20">
        <Reveal>
          <ImageFeature
            image={contactImage}
            imageAlt="Terraza de una habitación del Valentin Grand Park, entre palmeras"
            tag="Contacto"
            title="Cuéntanos tu proyecto."
            titleId="home-contact"
            reverse
          >
            <address className="space-y-4 not-italic">
              <p>
                {SEDE.address[0]}
                <br />
                {SEDE.address[1]}
              </p>
              <p>
                <a href={SEDE.phoneHref} className="link-text">
                  {SEDE.phone}
                </a>
                <br />
                <a href={`mailto:${SEDE.email}`} className="link-text">
                  {SEDE.email}
                </a>
              </p>
            </address>
            <PrimaryCTA />
          </ImageFeature>
        </Reveal>
      </div>

      <Reveal>
        <section className="section-y bg-arena text-grafito" aria-labelledby="home-trusted">
          <div className="wrap flex flex-col items-center">
            <h2 id="home-trusted" className="t-h2 write-in text-center">
              La confianza de líderes del sector
            </h2>
          </div>
          {/* Cinta en bucle infinito hacia la derecha. La lista se repite
              para que el salto al reiniciar no se note. El py deja aire para
              los logos que se escalan y que, si no, se recortarían arriba. */}
          <div className="mt-10 w-full overflow-hidden py-4">
            <ul className="marquee-track flex w-max items-center">
              {MARQUEE_BRANDS.map((brand, i) => (
                <li
                  key={`${brand.slug}-${i}`}
                  className="flex shrink-0 items-center px-5 md:px-10 lg:px-14"
                  aria-hidden={i >= TRUSTED_BRANDS.length}
                >
                  <BrandMark brand={brand} marquee />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>
    </div>
  );
}

// Vídeo del hero: en bucle y sin sonido. Con «reducir movimiento» activado
// se queda parado en el primer fotograma (el póster).
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.pause();
  }, []);
  return (
    <video
      ref={ref}
      src={heroVideo}
      poster={heroPoster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      className="absolute inset-0 -z-20 h-full w-full object-cover"
    />
  );
}

// Bloques de soluciones: filas de 2+1, 1+2 y 2+1 columnas en escritorio.
const SOLUTION_SPANS = [
  "lg:col-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-1",
];

function SolutionsGrid() {
  return (
    <section className="bg-blanco pt-14 pb-14 md:pt-20 md:pb-20" aria-labelledby="home-solutions">
      <div className="wrap">
        <h2 id="home-solutions" className="t-h2 max-w-xl">
          Nuestras soluciones.
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-6">
          {SOLUTIONS.map((solution, i) => {
            const image = getSlotImage(SLOTS.servicios(solution.slug));
            return (
              <li key={solution.slug} className={SOLUTION_SPANS[i]}>
                <Link
                  to="/servicios-ffe"
                  hash={solution.slug}
                  className="group relative isolate flex h-[260px] items-end overflow-hidden bg-grafito text-blanco md:h-[340px]"
                >
                  {image && (
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                  <span aria-hidden className="tile-shade absolute inset-0 -z-10" />
                  <span className="draw-group flex items-end gap-3 p-6 md:p-8">
                    <span className="text-[20px] font-semibold leading-snug md:text-[24px]">
                      <span className="link-text">{solution.title}</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="mb-0.5 h-6 w-6 shrink-0 text-ambar transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// Logos de la cinta: la lista 4 veces. La animación recorre la mitad de la
// pista, así que esa mitad (2 listas) debe ser más ancha que la pantalla.
const MARQUEE_BRANDS = [...TRUSTED_BRANDS, ...TRUSTED_BRANDS, ...TRUSTED_BRANDS, ...TRUSTED_BRANDS];

// Proyectos del carrusel de la portada: no son necesariamente todos los de
// PROJECTS, ni en el mismo orden.
const CAROUSEL_PROJECTS = ["melia-trinidad-peninsula", "sercotel-canteras", "valentin-somni"].map(
  (slug) => ({
    project: PROJECTS.find((p) => p.slug === slug)!,
    image: {
      "melia-trinidad-peninsula": projectMeliaTrinidad,
      "sercotel-canteras": projectSercotelCanteras,
      "valentin-somni": projectValentinSomni,
    }[slug],
  }),
);

const SLIDE_INTERVAL_MS = 6000;

function ProjectsShowcase() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(
      () => setIndex((i) => (i + 1) % CAROUSEL_PROJECTS.length),
      SLIDE_INTERVAL_MS,
    );
    return () => window.clearTimeout(id);
  }, [index, paused]);

  const count = CAROUSEL_PROJECTS.length;
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  return (
    <section className="section-y bg-blanco" aria-label="Proyectos destacados">
      <div
        className="relative aspect-[4/3] w-full overflow-hidden bg-grafito text-blanco md:aspect-[16/7]"
        aria-roledescription="carrusel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div
          className="flex h-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {CAROUSEL_PROJECTS.map(({ project, image }, i) => (
            <div
              key={project.slug}
              className="relative isolate h-full w-full shrink-0"
              aria-roledescription="diapositiva"
              aria-label={`${i + 1} de ${CAROUSEL_PROJECTS.length}`}
              aria-hidden={i !== index}
              inert={i !== index}
            >
              <img
                src={image}
                alt={`Proyecto ${project.name} en ${project.location}`}
                loading="lazy"
                width={1536}
                height={1024}
                className="absolute inset-0 -z-20 h-full w-full object-cover"
              />
              <div aria-hidden className="carousel-shade absolute inset-0 -z-10" />
              <div className="absolute left-0 top-0 p-6 md:p-12">
                <h3 className="text-[26px] font-semibold leading-snug md:text-[38px]">
                  {project.name}
                </h3>
                <p className="mt-2 text-[15px] text-blanco/80 md:text-[17px]">
                  {projectMeta(project)}
                </p>
              </div>
              <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12">
                <Link
                  to="/proyectos/$slug"
                  params={{ slug: project.slug }}
                  className="inline-flex items-center gap-3 border border-blanco/60 px-6 py-3 text-[14px] font-medium transition-colors duration-300 hover:bg-blanco hover:text-grafito"
                >
                  Ver este proyecto <ArrowUpRight aria-hidden className="h-5 w-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        <span
          key={`progress-${index}`}
          aria-hidden
          className="slide-progress absolute bottom-0 left-0 h-[3px] w-full bg-ambar"
          style={{
            animationDuration: `${SLIDE_INTERVAL_MS}ms`,
            animationPlayState: paused ? "paused" : "running",
          }}
        />
        <CarouselArrows
          onPrev={prev}
          onNext={next}
          tone="light"
          className="absolute bottom-12 right-10 hidden md:flex"
        />
      </div>
      <CarouselArrows
        onPrev={prev}
        onNext={next}
        tone="dark"
        className="wrap mt-6 flex justify-center md:hidden"
      />
      <div className="mt-8 flex justify-center md:mt-10">
        <Link
          to="/proyectos"
          className="draw-group inline-flex items-center gap-3 text-[14px] font-semibold"
        >
          <span className="link-text">Ver más proyectos</span>{" "}
          <ArrowUpRight aria-hidden className="h-5 w-5 text-ambar" />
        </Link>
      </div>
    </section>
  );
}

function CarouselArrows({
  onPrev,
  onNext,
  tone,
  className,
}: {
  onPrev: () => void;
  onNext: () => void;
  /** light: sobre la foto (gris claro → blanco). dark: sobre fondo blanco, en móvil. */
  tone: "light" | "dark";
  className?: string;
}) {
  const button = `slider-arrow flex h-11 w-11 cursor-pointer items-center justify-center border border-current transition-colors duration-300 ${
    tone === "light" ? "text-blanco/70 hover:text-blanco" : "text-grafito/45 hover:text-grafito"
  }`;
  return (
    <div className={`items-center gap-3 ${className ?? ""}`}>
      <button type="button" onClick={onPrev} aria-label="Proyecto anterior" className={button}>
        <ArrowLeft aria-hidden className="h-5 w-5" strokeWidth={1.25} />
      </button>
      <button type="button" onClick={onNext} aria-label="Proyecto siguiente" className={button}>
        <ArrowRight aria-hidden className="h-5 w-5" strokeWidth={1.25} />
      </button>
    </div>
  );
}
