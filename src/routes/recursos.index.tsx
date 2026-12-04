import { createFileRoute } from "@tanstack/react-router";
import { ResourcesPage, resourcesHead } from "@/pages/Resources";

export const Route = createFileRoute("/recursos/")({
  head: () => resourcesHead("es"),
  component: ResourcesPage,
});
