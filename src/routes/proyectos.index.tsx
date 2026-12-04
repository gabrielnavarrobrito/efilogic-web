import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage, projectsHead } from "@/pages/Projects";

export const Route = createFileRoute("/proyectos/")({
  head: () => projectsHead("es"),
  component: ProjectsPage,
});
