import { createFileRoute } from "@tanstack/react-router";
import { Home, homeHead } from "@/pages/Home";

export const Route = createFileRoute("/en/")({
  head: () => homeHead("en"),
  component: Home,
});
