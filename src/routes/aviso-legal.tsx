import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/site/LegalPage";

export const Route = createFileRoute("/aviso-legal")({
  head: () => legalHead("es", "aviso-legal"),
  component: () => <LegalPage slug="aviso-legal" />,
});
