import { createFileRoute } from "@tanstack/react-router";
import { SolutionsPage, solutionsHead } from "@/pages/Solutions";

export const Route = createFileRoute("/servicios-ffe")({
  head: () => solutionsHead("es"),
  component: SolutionsPage,
});
