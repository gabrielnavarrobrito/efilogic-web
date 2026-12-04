import { createFileRoute } from "@tanstack/react-router";
import { ProjectPage, loadProject, projectHead } from "@/pages/Project";

export const Route = createFileRoute("/proyectos/$slug")({
  loader: ({ params }) => loadProject("es", params.slug),
  head: ({ loaderData, params }) => projectHead("es", loaderData?.project, params.slug),
  component: Page,
});

function Page() {
  return <ProjectPage project={Route.useLoaderData().project} />;
}
