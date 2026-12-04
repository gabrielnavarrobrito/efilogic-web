import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage, projectsHead } from "@/pages/Projects";

export const Route = createFileRoute("/en/projects/")({
  head: () => projectsHead("en"),
  component: ProjectsPage,
});
