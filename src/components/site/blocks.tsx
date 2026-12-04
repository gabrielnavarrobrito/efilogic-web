import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import type { CaseStudy as CaseT, Resource } from "@/content/site";
import { useContent } from "@/lib/i18n";
import { SLOTS, getSlotImage } from "@/content/images";
import { getBrandLogo } from "@/content/logos";
import { EditorialImage, Eyebrow } from "./primitives";
import { cn } from "@/lib/utils";

const BRAND_MARK_BOX =
  "flex h-7 w-12 shrink-0 items-center justify-center sm:h-9 sm:w-20 md:h-10 md:w-28 lg:h-12 lg:w-32";

// Algunos logos traen el trazo más fino o un marco más cuadrado que el resto
// de wordmarks horizontales, así que a ojo se ven más pequeños aunque midan
// lo mismo. Este ajuste compensa ese efecto óptico.
const LOGO_SCALE: Record<string, number> = {
  melia: 1.15,
  "hd-hotels": 1.25,
  lopesan: 1.45,
};

// Tamaño para la cinta de logos, donde no hace falta encajarlos todos en una fila.
const BRAND_MARK_BOX_MARQUEE =
  "flex h-10 w-28 shrink-0 items-center justify-center md:h-12 md:w-32";

export function BrandMark({
  brand,
  marquee = false,
}: {
  brand: { slug: string; name: string; suffix?: string };
  marquee?: boolean;
}) {
  const box = marquee ? BRAND_MARK_BOX_MARQUEE : BRAND_MARK_BOX;
  const logo = getBrandLogo(brand.slug);
  if (logo) {
    const scale = LOGO_SCALE[brand.slug];
    return (
      <div className={box}>
        <img
          src={logo}
          alt={brand.name}
          loading="lazy"
          className="logo-mono h-full w-full object-contain"
          style={scale ? { transform: `scale(${scale})` } : undefined}
        />
      </div>
    );
  }
  return (
    <div className={box}>
      <p className="whitespace-nowrap text-[12px] font-semibold leading-tight text-grafito sm:text-[16px]">
        {brand.name}
      </p>
    </div>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <AccordionPrimitive.Root type="single" collapsible className="border-t border-line-strong">
      {items.map((f, i) => (
        <AccordionPrimitive.Item key={f.q} value={`f${i}`} className="border-b border-line-strong">
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left">
              <span className="t-h3 text-[20px] md:text-[22px]">{f.q}</span>
              <Plus
                strokeWidth={1.5}
                aria-hidden
                className="h-6 w-6 shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-45"
              />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="measure pb-8">{f.a}</p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}

/** Tarjeta de proyecto para la rejilla de /proyectos: foto, nombre y lugar. */
export function ProjectCard({ c }: { c: CaseT }) {
  const { UI, path } = useContent();
  const src = getSlotImage(SLOTS.proyectos(c.slug).hero);
  return (
    <Link to={path(`/proyectos/${c.slug}`)} className="group draw-group block">
      <div className="relative aspect-[3/2] overflow-hidden bg-crema">
        {src ? (
          <img
            src={src}
            alt={UI.projectCardAlt(c.name, c.location)}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="placeholder-img flex h-full w-full items-center justify-center">
            <span className="t-eyebrow opacity-60">{UI.imagePlaceholder}</span>
          </div>
        )}
      </div>
      <h2 className="mt-6 text-[22px] font-semibold leading-snug md:text-[26px]">
        <span className="draw-line">{c.name}</span>
      </h2>
      <p className="mt-1.5 text-[15px] text-grafito/60 md:text-[16px]">{c.location}</p>
    </Link>
  );
}

export function ResourceCard({ r }: { r: Resource }) {
  const { UI, path } = useContent();
  return (
    <Link
      to={path(`/recursos/${r.slug}`)}
      className="card-edit group draw-group flex h-full flex-col bg-blanco"
    >
      <EditorialImage alt={UI.resourceAlt(r.title)} ratio="3/2" slot={SLOTS.recursos(r.slug)} />
      <div className="flex flex-1 flex-col p-8">
        <span className="tag self-start">{r.kind}</span>
        <h3 className="mt-5 text-[21px] font-medium leading-snug">{r.title}</h3>
        <p className="mt-3 text-[16px] leading-relaxed">{r.excerpt}</p>
        <span className="mt-auto pt-6 text-[14px] font-semibold">
          <span className="link-text">{UI.read}</span>
        </span>
      </div>
    </Link>
  );
}

type Errors = Partial<
  Record<"nombre" | "email" | "empresa" | "perfil" | "descripcion" | "privacidad", string>
>;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTACT_ENDPOINT = "/api/contact.php";

export function ContactForm() {
  const { CTA_LABEL, PERFILES, UI, path } = useContent();
  const T = UI.form;
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  // Marca de tiempo para descartar envíos automáticos instantáneos (ver public/api/contact.php).
  const startedAt = useRef(Date.now());

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      nombre: String(fd.get("nombre") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      empresa: String(fd.get("empresa") ?? "").trim(),
      perfil: String(fd.get("perfil") ?? ""),
      descripcion: String(fd.get("descripcion") ?? "").trim(),
      privacidad: fd.get("privacidad") === "on",
    };
    const errs: Errors = {};
    if (!data.nombre) errs.nombre = T.errors.nombre;
    if (!EMAIL_RE.test(data.email)) errs.email = T.errors.email;
    if (!data.empresa) errs.empresa = T.errors.empresa;
    if (!PERFILES.some((p) => p.value === data.perfil)) errs.perfil = T.errors.perfil;
    if (data.descripcion.length < 10) errs.descripcion = T.errors.descripcion;
    if (!data.privacidad) errs.privacidad = T.errors.privacidad;
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          ...data,
          website: String(fd.get("website") ?? ""),
          elapsed: Date.now() - startedAt.current,
        }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border border-grafito p-10">
        <Eyebrow>{T.sentEyebrow}</Eyebrow>
        <p className="t-h3 mt-4">{T.sentTitle}</p>
        <p className="mt-4 measure">{T.sentText}</p>
      </div>
    );
  }

  const field = (name: keyof Errors, label: string, input: React.ReactNode) => (
    <div>
      <label htmlFor={name} className="t-eyebrow block">
        {label}
      </label>
      {input}
      {errors[name] && (
        <p id={`${name}-err`} className="mt-2 text-[14px] font-medium text-destructive">
          {errors[name]}
        </p>
      )}
    </div>
  );
  const aria = (n: keyof Errors) => ({
    "aria-invalid": !!errors[n] || undefined,
    "aria-describedby": errors[n] ? `${n}-err` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 md:grid-cols-2">
      {/* Campo trampa anti-spam: invisible para personas, los bots suelen rellenarlo. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">{T.honeypot}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {field(
        "nombre",
        T.name,
        <input
          id="nombre"
          name="nombre"
          autoComplete="name"
          maxLength={120}
          className="field"
          {...aria("nombre")}
        />,
      )}
      {field(
        "email",
        T.email,
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={255}
          className="field"
          {...aria("email")}
        />,
      )}
      {field(
        "empresa",
        T.company,
        <input
          id="empresa"
          name="empresa"
          autoComplete="organization"
          maxLength={160}
          className="field"
          {...aria("empresa")}
        />,
      )}
      {field(
        "perfil",
        T.profile,
        <select
          id="perfil"
          name="perfil"
          defaultValue=""
          className="field cursor-pointer"
          {...aria("perfil")}
        >
          <option value="" disabled>
            {T.profilePlaceholder}
          </option>
          {PERFILES.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>,
      )}
      <div className="md:col-span-2">
        {field(
          "descripcion",
          T.description,
          <textarea
            id="descripcion"
            name="descripcion"
            rows={3}
            maxLength={3000}
            className="field resize-y"
            placeholder={T.descriptionPlaceholder}
            {...aria("descripcion")}
          />,
        )}
      </div>
      <div className="md:col-span-2">
        <label htmlFor="privacidad" className="flex cursor-pointer items-start gap-3 text-[15px]">
          <input
            id="privacidad"
            name="privacidad"
            type="checkbox"
            required
            className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-grafito"
            {...aria("privacidad")}
          />
          <span>
            {T.privacyBefore}{" "}
            <Link to={path("/politica-de-privacidad")} target="_blank" className="link-text">
              {T.privacyLink}
            </Link>
            . <span aria-hidden>*</span>
          </span>
        </label>
        {errors.privacidad && (
          <p id="privacidad-err" className="mt-2 text-[14px] font-medium text-destructive">
            {errors.privacidad}
          </p>
        )}
      </div>
      <div className="flex flex-col items-start gap-4 pt-4 md:col-span-2 md:pt-6">
        <button type="submit" className="btn-link" disabled={status === "sending"}>
          {status === "sending" ? T.sending : CTA_LABEL}
        </button>
        {status === "error" && (
          <p role="alert" className="text-[15px] font-medium text-destructive">
            {T.sendError}
          </p>
        )}
      </div>
    </form>
  );
}
