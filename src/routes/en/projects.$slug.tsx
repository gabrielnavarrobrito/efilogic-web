import { createFileRoute } from "@tanstack/react-router";
import { ProjectPage, loadProject, projectHead } from "@/pages/Project";

export const Route = createFileRoute("/en/projects/$slug")({
  loader: ({ params }) => loadProject("en", params.slug),
  head: ({ loaderData, params }) => projectHead("en", loaderData?.project, params.slug),
  component: Page,
});

function Page() {
  return <ProjectPage project={Route.useLoaderData().project} />;
}
