import { createFileRoute } from "@tanstack/react-router";
import { ContactPage, contactHead } from "@/pages/Contact";

export const Route = createFileRoute("/contacto")({
  head: () => contactHead("es"),
  component: ContactPage,
});
