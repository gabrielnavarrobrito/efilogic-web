import { createFileRoute } from "@tanstack/react-router";
import { AboutPage, aboutHead } from "@/pages/About";

export const Route = createFileRoute("/sobre-efilogic")({
  head: () => aboutHead("es"),
  component: AboutPage,
});
