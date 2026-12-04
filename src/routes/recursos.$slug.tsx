import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage, loadResource, resourceHead } from "@/pages/Resource";

export const Route = createFileRoute("/recursos/$slug")({
  loader: ({ params }) => loadResource("es", params.slug),
  head: ({ loaderData, params }) => resourceHead("es", loaderData?.resource, params.slug),
  component: Page,
});

function Page() {
  return <ResourcePage resource={Route.useLoaderData().resource} />;
}
