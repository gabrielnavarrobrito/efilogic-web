import { createFileRoute } from "@tanstack/react-router";
import { ENTITY, SEDE } from "@/content/site";
import { PageHero } from "@/components/site/primitives";
import { ContactForm } from "@/components/site/blocks";
import { seo } from "@/lib/seo";
import contactImage from "@/assets/images/contacto/camas-balinesas.webp";
import dataImage from "@/assets/images/contacto/comedor-biblioteca.webp";

export const Route = createFileRoute("/contacto")({
  head: () =>
    seo({
      title: "Contacto · Proyectos FF&E hoteleros | Efilogic",
      description:
        "Cuéntanos tu proyecto hotelero y tu fecha de apertura. Efilogic, partner FF&E con sede en Las Palmas de Gran Canaria.",
      path: "/contacto",
      crumbs: [{ name: "Contacto", path: "/contacto" }],
    }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero title="Contacto." />
      {/* Dos filas con la foto pegada al borde de la pantalla, como en la
          portada: formulario + foto, y foto + datos sobre arena. El envoltorio
          evita que la regla .page-hero + * afecte a la primera fila. */}
      <div className="pb-14 md:pb-20">
        <div className="grid lg:grid-cols-12">
          <div className="bg-blanco pt-4 pb-14 pl-[clamp(24px,6vw,96px)] pr-6 md:pb-20 md:pr-16 lg:col-span-7">
            <ContactForm />
          </div>
          <div className="relative aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-[480px]">
            <img
              src={contactImage}
              alt="Camas balinesas junto a la piscina del Valentin Somni, con vistas a la sierra"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="mt-10 grid md:mt-16 lg:mt-20 lg:grid-cols-12">
          <div className="relative aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
            <img
              src={dataImage}
              alt="Comedor privado rodeado de librerías en el Meliá Trinidad Península, en Cuba"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <address className="flex flex-col justify-center gap-6 bg-arena px-6 py-14 text-[18px] leading-relaxed not-italic md:px-16 md:py-20 lg:col-span-5">
            <p>
              {SEDE.address[0]}
              <br />
              {SEDE.address[1]}, España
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
            <p className="text-[15px] text-grafito/70">{ENTITY}</p>
          </address>
        </div>
      </div>
    </>
  );
}
