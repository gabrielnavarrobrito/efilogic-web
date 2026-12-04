import { createFileRoute } from "@tanstack/react-router";
import { SolutionsPage, solutionsHead } from "@/pages/Solutions";

export const Route = createFileRoute("/en/solutions")({
  head: () => solutionsHead("en"),
  component: SolutionsPage,
});
