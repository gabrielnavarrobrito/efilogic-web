import { createFileRoute } from "@tanstack/react-router";
import { AboutPage, aboutHead } from "@/pages/About";

export const Route = createFileRoute("/en/about")({
  head: () => aboutHead("en"),
  component: AboutPage,
});
