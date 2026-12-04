import { Link } from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useContent } from "@/lib/i18n";
import { getSlotImage } from "@/content/images";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("t-eyebrow", className)}>
      <span>{children}</span>
    </p>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  as = "h2",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
}) {
  const H = as;
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow && <Eyebrow className="mb-6">{eyebrow}</Eyebrow>}
      <H className={as === "h1" ? "t-h1" : "t-h2"}>{title}</H>
      {lead && <p className="t-lead mt-6 measure">{lead}</p>}
    </div>
  );
}

/** Llamada a contacto: texto en mayúsculas subrayado en ámbar, sin caja. */
export function PrimaryCTA({ className }: { className?: string }) {
  const { CTA_LABEL, path } = useContent();
  return (
    <Link to={path("/contacto")} className={cn("btn-link", className)}>
      {CTA_LABEL}
    </Link>
  );
}

/** Etiqueta ámbar que corona un título, como en los bloques de imagen grande. */
export function SectionTag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block w-fit bg-ambar px-5 py-2.5 text-[14px] font-bold text-grafito",
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * Bloque de imagen grande a sangre + panel de texto (etiqueta ámbar, título,
 * subtexto). La imagen ocupa la mitad de la sección sin recortes decorativos.
 */
export function ImageFeature({
  image,
  imageAlt,
  tag,
  title,
  titleId,
  children,
  reverse = false,
  imageBelowOnMobile = false,
  className,
}: {
  image: string;
  imageAlt: string;
  tag: string;
  title: ReactNode;
  titleId?: string;
  children: ReactNode;
  reverse?: boolean;
  /** En móvil, la foto va debajo del texto. */
  imageBelowOnMobile?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grid lg:grid-cols-2", className)}>
      <div
        className={cn(
          "relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px]",
          imageBelowOnMobile && "order-2 lg:order-none",
          reverse && "lg:order-2",
        )}
      >
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <div
        className={cn(
          "flex flex-col justify-center bg-blanco px-6 py-14 md:px-16 md:py-20",
          reverse && "lg:order-1",
        )}
      >
        <SectionTag>{tag}</SectionTag>
        <h2 id={titleId} className="t-h2 mt-6 max-w-md">
          {title}
        </h2>
        <div className="mt-6 space-y-6 text-[16px] leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export function EditorialImage({
  alt,
  caption,
  ratio = "4/5",
  className,
  src,
  slot,
}: {
  alt: string;
  caption?: string;
  ratio?: string;
  className?: string;
  /** URL directa de la imagen. Tiene prioridad sobre `slot`. */
  src?: string;
  /** Hueco de foto definido en src/content/images.ts (ver SLOTS). */
  slot?: string;
}) {
  const { UI } = useContent();
  const resolvedSrc = src ?? (slot ? getSlotImage(slot) : undefined);
  return (
    <figure className={cn("relative w-full", className)} style={{ aspectRatio: ratio }}>
      {resolvedSrc ? (
        <img
          src={resolvedSrc}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="placeholder-img flex h-full w-full items-center justify-center"
        >
          <span className="t-eyebrow opacity-60">{UI.imagePlaceholder}</span>
        </div>
      )}
      {caption && (
        <figcaption className="t-eyebrow absolute bottom-4 left-4 bg-blanco px-3 py-2 text-grafito">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("is-visible");
            io.disconnect();
          }
        });
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("reveal", className)}>
      {children}
    </div>
  );
}

export function Stat({
  value,
  label,
  inverse = false,
  compact = false,
}: {
  value: string;
  label: string;
  inverse?: boolean;
  /** Versión reducida, para columnas laterales. */
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "border-t",
        compact ? "pt-4" : "pt-6",
        inverse ? "border-line-inverse" : "border-line-strong",
      )}
    >
      <p className={compact ? "text-[32px] font-light leading-none md:text-[40px]" : "t-figure"}>
        {value}
      </p>
      <p className={cn("t-eyebrow", compact ? "mt-3" : "mt-4")}>{label}</p>
    </div>
  );
}

/** Cabecera de página interior: título sobre blanco. */
export function PageHero({ title }: { title: ReactNode }) {
  return (
    <section className="page-hero bg-blanco">
      <div className="wrap pt-12 pb-12 md:pt-20 md:pb-16">
        <h1 className="t-h1 max-w-4xl">{title}</h1>
      </div>
    </section>
  );
}
