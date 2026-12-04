// Cada página exporta su componente y la función head que usan las rutas de
// los dos idiomas (src/routes y src/routes/en).
/* eslint-disable react-refresh/only-export-components */
import {
  EditorialImage,
  PageHero,
  PrimaryCTA,
  Reveal,
  SectionTag,
} from "@/components/site/primitives";
import { SLOTS } from "@/content/images";
import { seo } from "@/lib/seo";
import { contentFor, localizePath, useContent, type Lang } from "@/lib/i18n";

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

export function aboutHead(lang: Lang) {
  const { ENTITY, PAGE_META } = contentFor(lang);
  const path = localizePath("/sobre-efilogic", lang);
  return seo({
    title: PAGE_META.about.title,
    description: ENTITY,
    path,
    lang,
    crumbs: [{ name: PAGE_META.about.crumb, path }],
  });
}

export function AboutPage() {
  const { ABOUT, PROCESS, PROCESS_INTRO, UI } = useContent();
  return (
    <>
      <PageHero title={ABOUT.title} />
      <section className="bg-blanco section-y">
        <div className="wrap grid items-center gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <EditorialImage
              alt={ABOUT.imageAlt}
              ratio="4/5"
              slot={SLOTS.sobreEfilogic.restaurante}
            />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <h2 className="t-h2">{ABOUT.heading}</h2>
            {ABOUT.paragraphs.map((p, i) => (
              <p key={p} className={`${i === 0 ? "mt-6" : "mt-4"} measure`}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>
      <section
        id={ABOUT.howWeWorkAnchor}
        className="scroll-mt-24 bg-blanco section-y"
        aria-labelledby="como-trabajamos-titulo"
      >
        <div className="wrap">
          <SectionTag>{ABOUT.howWeWorkTag}</SectionTag>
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
                    alt={UI.phaseAlt(p.title)}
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
                        <span className="sr-only">{UI.phase(i + 1)}</span>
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
