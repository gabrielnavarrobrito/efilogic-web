// Cada página exporta su componente y la función head que usan las rutas de
// los dos idiomas (src/routes y src/routes/en).
/* eslint-disable react-refresh/only-export-components */
import { PageHero } from "@/components/site/primitives";
import { ContactForm } from "@/components/site/blocks";
import { seo } from "@/lib/seo";
import { contentFor, localizePath, useContent, type Lang } from "@/lib/i18n";
import contactImage from "@/assets/images/contacto/butacas-recepcion.webp";

export function contactHead(lang: Lang) {
  const { PAGE_META } = contentFor(lang);
  const path = localizePath("/contacto", lang);
  return seo({
    title: PAGE_META.contact.title,
    description: PAGE_META.contact.description,
    path,
    lang,
    crumbs: [{ name: PAGE_META.contact.crumb, path }],
  });
}

export function ContactPage() {
  const { SEDE, UI } = useContent();
  return (
    <>
      <PageHero title={UI.contactTag} />
      {/* Como en la portada: datos a la izquierda y formulario a la derecha.
          La foto va bajo los datos. El envoltorio evita que la regla
          .page-hero + * afecte a esta fila. */}
      <div className="pb-14 md:pb-20">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Datos arriba y la foto debajo, estirada hasta donde acaba el formulario. */}
          <div className="flex flex-col gap-8 lg:col-span-5">
            <address className="flex flex-col gap-6 text-[18px] leading-relaxed not-italic">
              <p>
                {SEDE.address[0]}
                <br />
                {SEDE.address[1]}, {UI.country}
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
            <div className="relative aspect-[3/4] w-2/3 max-w-[340px] lg:aspect-auto lg:min-h-[220px] lg:w-[60%] lg:flex-1">
              <img
                src={contactImage}
                alt={UI.contactImageAlt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
