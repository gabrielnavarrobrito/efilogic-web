import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage, loadResource, resourceHead } from "@/pages/Resource";

export const Route = createFileRoute("/en/resources/$slug")({
  loader: ({ params }) => loadResource("en", params.slug),
  head: ({ loaderData, params }) => resourceHead("en", loaderData?.resource, params.slug),
  component: Page,
});

function Page() {
  return <ResourcePage resource={Route.useLoaderData().resource} />;
}
