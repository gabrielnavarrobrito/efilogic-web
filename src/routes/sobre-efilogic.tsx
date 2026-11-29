import { createFileRoute } from "@tanstack/react-router";
import { ENTITY, PROCESS, PROCESS_INTRO } from "@/content/site";
import {
  EditorialImage,
  PageHero,
  PrimaryCTA,
  Reveal,
  SectionTag,
} from "@/components/site/primitives";
import { SLOTS } from "@/content/images";
import { seo } from "@/lib/seo";

const LEAD =
  "Llevamos más de 25 años sentados en la mesa de cada proyecto, no detrás de un catálogo.";

// Fases de Cómo trabajamos. Tamaños variados a propósito, para que la galería
// no se vea como una cuadrícula repetitiva: 7+5 llenan la primera fila, 4+8 la
// segunda, 6 la última.
const PROCESS_LAYOUT = [
  { span: "md:col-span-7", ratio: "16/10" },
  { span: "md:col-span-5", ratio: "3/4" },
  { span: "md:col-span-4", ratio: "1/1" },
  { span: "md:col-span-8", ratio: "16/9" },
  { span: "md:col-span-6", ratio: "4/3" },
];

export const Route = createFileRoute("/sobre-efilogic")({
  head: () =>
    seo({
      title: "Sobre Efilogic · Partner FF&E en Las Palmas de Gran Canaria",
      description: ENTITY,
      path: "/sobre-efilogic",
      crumbs: [{ name: "Sobre Efilogic", path: "/sobre-efilogic" }],
    }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero title="Partner, no proveedor." />
      <section className="bg-blanco section-y">
        <div className="wrap grid items-center gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <EditorialImage
              alt="Restaurante de hotel terminado con luz natural"
              ratio="4/5"
              slot={SLOTS.sobreEfilogic.restaurante}
            />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <h2 className="t-h2">Así trabajamos contigo.</h2>
            <p className="mt-6 measure">
              No vendemos mobiliario suelto. Nos implicamos en tu proyecto para que el diseño, el
              presupuesto y la fecha de apertura lleguen intactos.
            </p>
            <p className="mt-4 measure">
              Desde 2002, en Efilogic conectamos mercados internacionales ofreciendo soluciones
              integrales de producción, transporte y logística. Nacimos dominando la cadena de
              suministro global y evolucionamos para dar respuesta a las exigencias reales del
              equipamiento hotelero y el canal Contract.
            </p>
            <p className="mt-4 measure">
              Nuestra filosofía se basa en un compromiso innegociable: la fiabilidad operativa y la
              tranquilidad del cliente. Combinamos cercanía en el trato, control directo en cuatro
              continentes y supervisión en cada fase para acompañar a cadenas hoteleras y gestores
              de proyectos de principio a fin, garantizando resultados a medida y aperturas sin
              imprevistos.
            </p>
          </div>
        </div>
      </section>
      <section
        id="como-trabajamos"
        className="scroll-mt-24 bg-blanco section-y"
        aria-labelledby="como-trabajamos-titulo"
      >
        <div className="wrap">
          <SectionTag>Cómo trabajamos</SectionTag>
          <h2 id="como-trabajamos-titulo" className="t-h2 mt-6 max-w-2xl">
            {PROCESS_INTRO.title}
          </h2>
          <p className="mt-6 max-w-xl">{PROCESS_INTRO.lead}</p>
        </div>
        <ol className="wrap mt-14 grid gap-x-6 gap-y-14 md:grid-cols-12">
          {PROCESS.map((p, i) => (
            <li key={p.title} className={PROCESS_LAYOUT[i]!.span}>
              <Reveal>
                <div id={p.anchor} className="scroll-mt-24">
                  <EditorialImage
                    alt={`Fase de ${p.title.toLowerCase()} en un proyecto FF&E hotelero`}
                    ratio={PROCESS_LAYOUT[i]!.ratio}
                    slot={SLOTS.comoTrabajamos(p.anchor)}
                  />
                  <div className="mt-6 flex gap-5">
                    <span
                      aria-hidden
                      className="flex h-14 w-14 shrink-0 items-center justify-center bg-grafito text-[22px] font-bold text-ambar"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="t-h3">
                        <span className="sr-only">Fase {i + 1}: </span>
                        {p.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed">{p.text}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-blanco">
        <div className="wrap flex justify-center pb-14 md:pb-20">
          <PrimaryCTA />
        </div>
      </section>
    </>
  );
}
