// Cada página exporta su componente y la función head que usan las rutas de
// los dos idiomas (src/routes y src/routes/en).
/* eslint-disable react-refresh/only-export-components */
import { PageHero } from "@/components/site/primitives";
import { ContactForm } from "@/components/site/blocks";
import { seo } from "@/lib/seo";
import { contentFor, localizePath, useContent, type Lang } from "@/lib/i18n";
import logoSaffron from "@/assets/brand/efilogic-logo-saffron.png";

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
      {/* Formulario a la izquierda y, a la derecha, los datos en pequeño con el
          logotipo en saffron debajo, alineado con el final del formulario. En
          móvil, datos primero y sin logotipo. El envoltorio evita que la regla .page-hero + *
          afecte a esta fila. */}
      <div className="pb-14 md:pb-20">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:order-2 lg:col-span-5">
            <address className="flex flex-col gap-3 text-[15px] font-medium leading-relaxed not-italic">
              <p>
                {SEDE.address[0]}
                <br />
                {SEDE.address[1]}, {UI.country}
              </p>
              <p>
                {UI.phonePrefix}{" "}
                <a href={SEDE.phoneHref} className="link-text">
                  {SEDE.phone}
                </a>
                <br />
                <a href={`mailto:${SEDE.email}`} className="link-text">
                  {SEDE.email}
                </a>
              </p>
            </address>
            <div className="hidden flex-1 items-end lg:flex">
              {/* Decorativo: el logotipo ya está en la cabecera. */}
              <img
                src={logoSaffron}
                alt=""
                width={773}
                height={257}
                loading="lazy"
                decoding="async"
                className="h-auto w-full max-w-[320px]"
              />
            </div>
          </div>
          <div className="lg:order-1 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
