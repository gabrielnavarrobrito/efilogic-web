import { createFileRoute } from "@tanstack/react-router";
import { ResourcesPage, resourcesHead } from "@/pages/Resources";

export const Route = createFileRoute("/en/resources/")({
  head: () => resourcesHead("en"),
  component: ResourcesPage,
});
