// Cada página exporta su componente y la función head que usan las rutas de
// los dos idiomas (src/routes y src/routes/en).
/* eslint-disable react-refresh/only-export-components */
import { PageHero, Reveal } from "@/components/site/primitives";
import { ProjectCard } from "@/components/site/blocks";
import { seo } from "@/lib/seo";
import { contentFor, localizePath, useContent, type Lang } from "@/lib/i18n";

export function projectsHead(lang: Lang) {
  const { PAGE_META } = contentFor(lang);
  const path = localizePath("/proyectos", lang);
  return seo({
    title: PAGE_META.projects.title,
    description: PAGE_META.projects.description,
    path,
    lang,
    crumbs: [{ name: PAGE_META.projects.crumb, path }],
  });
}

export function ProjectsPage() {
  const { PROJECTS, UI } = useContent();
  return (
    <>
      <PageHero title={UI.projectsTitle} />
      <section className="bg-blanco pb-20 md:pb-28">
        <ul className="wrap grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
          {PROJECTS.map((c) => (
            <li key={c.slug}>
              <Reveal>
                <ProjectCard c={c} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
