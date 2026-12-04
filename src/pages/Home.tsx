// Cada página exporta su componente y la función head que usan las rutas de
// los dos idiomas (src/routes y src/routes/en).
/* eslint-disable react-refresh/only-export-components */
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { TRUSTED_BRANDS, projectMeta } from "@/content/site";
import { Reveal, SectionTag } from "@/components/site/primitives";
import { BrandMark, ContactForm } from "@/components/site/blocks";
import { seo } from "@/lib/seo";
import { contentFor, localizePath, useContent, type Lang } from "@/lib/i18n";
import { getSlotImage, SLOTS } from "@/content/images";
import heroVideo from "@/assets/home/hero.mp4";
import heroPoster from "@/assets/home/hero-poster.webp";
import projectSercotelCanteras from "@/assets/home/proyecto-sercotel-canteras.webp";
import projectValentinSomni from "@/assets/home/proyecto-valentin-somni.webp";
import projectMeliaTrinidad from "@/assets/home/proyecto-melia-trinidad-peninsula.webp";

export function homeHead(lang: Lang) {
  const { PAGE_META } = contentFor(lang);
  return seo({ ...PAGE_META.home, path: localizePath("/", lang), lang });
}

export function Home() {
  const { TAGLINE, HERO_SUBTITLE, HOME_INTRO, SEDE, UI, path } = useContent();
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <section className="home-hero relative isolate overflow-hidden bg-grafito text-blanco">
        <HeroVideo />
        {/* Capa oscura sobre el vídeo: más contraste para el texto y un tono más sobrio. */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-grafito/45" />
        <div aria-hidden className="hero-shade absolute inset-0 -z-10" />
        <div aria-hidden className="hero-vignette absolute inset-0 -z-10" />
        <div className="wrap flex h-full flex-col justify-end pb-10 pt-28 md:pb-16 md:pt-48">
          <h1 className="hero-rise max-w-[600px] text-[24px] font-medium leading-[1.15] sm:text-[30px] md:text-[34px] lg:text-[40px]">
            {TAGLINE}
          </h1>
          <p
            className="hero-rise mt-6 max-w-[520px] text-[15px] font-medium leading-snug md:mt-8 md:max-w-none md:whitespace-pre-line lg:text-[17px]"
            style={{ animationDelay: "350ms" }}
          >
            {HERO_SUBTITLE}
          </p>
        </div>
      </section>

      <Reveal>
        <section
          className="overflow-hidden bg-blanco pt-20 pb-6 md:pt-28 md:pb-10"
          aria-labelledby="home-about"
        >
          {/* Columna centrada: título centrado (en una línea en escritorio y
              desplazándose en horizontal con el scroll); texto y enlace
              alineados a la izquierda. */}
          <div className="wrap">
            <ScrollSlide>
              <h2 id="home-about" className="t-h2 text-center lg:whitespace-nowrap">
                {HOME_INTRO.title}
              </h2>
            </ScrollSlide>
            <div className="mx-auto max-w-[680px]">
              <div className="mt-8 space-y-6 text-[16px] leading-relaxed md:text-[17px]">
                {HOME_INTRO.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <Link
                  to={path("/sobre-efilogic")}
                  className="draw-group inline-flex items-center gap-3 text-[14px] font-semibold"
                >
                  <span className="link-text">{UI.aboutLink}</span>{" "}
                  <ArrowUpRight aria-hidden className="h-5 w-5 text-ambar" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <SolutionsGrid />
      </Reveal>

      <Reveal>
        <ProjectsShowcase />
      </Reveal>

      <Reveal>
        <section className="section-y bg-arena text-grafito" aria-labelledby="home-trusted">
          <div className="wrap flex flex-col items-center">
            <h2 id="home-trusted" className="t-h2 write-in text-center">
              {UI.trustedTitle}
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

      <Reveal>
        <section className="bg-blanco pt-20 pb-20 md:pt-32 md:pb-28" aria-labelledby="home-contact">
          {/* Datos a un lado y formulario al otro. */}
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionTag>{UI.contactTag}</SectionTag>
              <h2 id="home-contact" className="t-h2 mt-6 max-w-md">
                {UI.contactTitle}
              </h2>
              <address className="mt-8 space-y-4 text-[16px] leading-relaxed not-italic md:text-[17px]">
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
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}

// Desplaza su contenido en horizontal según el scroll: entra desde la derecha,
// queda centrado a media pantalla y sigue hacia la izquierda al bajar. Con
// «reducir movimiento» activado se queda quieto.
const SCROLL_SLIDE_PX = 160;

function ScrollSlide({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 cuando el centro del título está abajo del todo, 1 arriba del todo.
      const progress = Math.min(1, Math.max(0, 1 - (rect.top + rect.height / 2) / vh));
      el.style.transform = `translate3d(${(0.5 - progress) * 2 * SCROLL_SLIDE_PX}px, 0, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={ref} className="will-change-transform">
      {children}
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
  const { SOLUTIONS, UI, path } = useContent();
  return (
    <section className="bg-blanco pt-14 pb-14 md:pt-20 md:pb-20" aria-labelledby="home-solutions">
      <div className="wrap">
        <h2 id="home-solutions" className="t-h2 max-w-xl">
          {UI.solutionsTitle}
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-6">
          {SOLUTIONS.map((solution, i) => {
            const image = getSlotImage(SLOTS.servicios(solution.slug));
            return (
              <li key={solution.slug} className={SOLUTION_SPANS[i]}>
                <Link
                  to={path("/servicios-ffe")}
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

// Proyectos del carrusel de la portada: todos los publicados, en el orden de
// PROJECTS. Algunos tienen una foto elegida para la portada; el resto usa la
// foto principal de su ficha.
const HOME_PROJECT_IMAGES: Record<string, string> = {
  "melia-trinidad-peninsula": projectMeliaTrinidad,
  "sercotel-canteras": projectSercotelCanteras,
  "valentin-somni": projectValentinSomni,
};

const projectImage = (slug: string) =>
  HOME_PROJECT_IMAGES[slug] ?? getSlotImage(SLOTS.proyectos(slug).hero);

const SLIDE_INTERVAL_MS = 6000;
// Desplazamiento mínimo (px) para que un arrastre cambie de proyecto.
const DRAG_THRESHOLD = 60;

function ProjectsShowcase() {
  const { PROJECTS, UI, path } = useContent();
  const CAROUSEL_PROJECTS = PROJECTS.flatMap((project) => {
    const image = projectImage(project.slug);
    return image ? [{ project, image }] : [];
  });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Arrastre con ratón o dedo: posición inicial y desplazamiento actual.
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused || dragging || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(
      () => setIndex((i) => (i + 1) % CAROUSEL_PROJECTS.length),
      SLIDE_INTERVAL_MS,
    );
    return () => window.clearTimeout(id);
  }, [index, paused, dragging, CAROUSEL_PROJECTS.length]);

  const count = CAROUSEL_PROJECTS.length;
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      // Solo cuenta como arrastre si el gesto es sobre todo horizontal.
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - d.y)) return;
      d.moved = true;
      setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDragX(dx);
  };
  const endDrag = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    if (dragX <= -DRAG_THRESHOLD) next();
    else if (dragX >= DRAG_THRESHOLD) prev();
    setDragX(0);
    setDragging(false);
    // El clic que sigue al arrastre no debe abrir el proyecto.
    const el = viewport.current;
    if (el) {
      const stop = (ev: Event) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      el.addEventListener("click", stop, { capture: true, once: true });
      window.setTimeout(() => el.removeEventListener("click", stop, { capture: true }), 0);
    }
  };

  return (
    <section className="section-y bg-blanco" aria-labelledby="home-projects">
      <div className="wrap flex items-end justify-between gap-6">
        <h2 id="home-projects" className="t-h2">
          {UI.projectsTitle}
        </h2>
        <Link
          to={path("/proyectos")}
          className="draw-group hidden items-center gap-3 pb-1 text-[14px] font-semibold md:inline-flex"
        >
          <span className="link-text">{UI.allProjects}</span>{" "}
          <ArrowUpRight aria-hidden className="h-5 w-5 text-ambar" />
        </Link>
      </div>
      <div
        ref={viewport}
        className={`relative mt-10 aspect-[4/3] w-full touch-pan-y select-none overflow-hidden bg-grafito text-blanco md:mt-14 md:aspect-[16/7] ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        aria-roledescription={UI.carousel}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div
          className={`flex h-full ${dragging ? "" : "transition-transform duration-700 ease-out"}`}
          style={{ transform: `translateX(calc(-${index * 100}% + ${dragX}px))` }}
        >
          {CAROUSEL_PROJECTS.map(({ project, image }, i) => (
            <div
              key={project.slug}
              className="relative isolate h-full w-full shrink-0"
              aria-roledescription={UI.slide}
              aria-label={UI.slideOf(i + 1, CAROUSEL_PROJECTS.length)}
              aria-hidden={i !== index}
              inert={i !== index}
            >
              <img
                src={image}
                alt={UI.projectAlt(project.name, project.location)}
                loading="lazy"
                draggable={false}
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
                  to={path(`/proyectos/${project.slug}`)}
                  draggable={false}
                  className="inline-flex items-center gap-3 border border-blanco/60 px-6 py-3 text-[14px] font-medium transition-colors duration-300 hover:bg-blanco hover:text-grafito"
                >
                  {UI.viewProject} <ArrowUpRight aria-hidden className="h-5 w-5" />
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
            animationPlayState: paused || dragging ? "paused" : "running",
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
      <div className="mt-8 flex justify-center md:hidden">
        <Link
          to={path("/proyectos")}
          className="draw-group inline-flex items-center gap-3 text-[14px] font-semibold"
        >
          <span className="link-text">{UI.allProjects}</span>{" "}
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
  const { UI } = useContent();
  const button = `slider-arrow flex h-11 w-11 cursor-pointer items-center justify-center border border-current transition-colors duration-300 ${
    tone === "light" ? "text-blanco/70 hover:text-blanco" : "text-grafito/45 hover:text-grafito"
  }`;
  return (
    <div className={`items-center gap-3 ${className ?? ""}`}>
      <button type="button" onClick={onPrev} aria-label={UI.prevProject} className={button}>
        <ArrowLeft aria-hidden className="h-5 w-5" strokeWidth={1.25} />
      </button>
      <button type="button" onClick={onNext} aria-label={UI.nextProject} className={button}>
        <ArrowRight aria-hidden className="h-5 w-5" strokeWidth={1.25} />
      </button>
    </div>
  );
}
