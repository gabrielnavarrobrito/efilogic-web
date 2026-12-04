import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/site/LegalPage";

export const Route = createFileRoute("/politica-de-privacidad")({
  head: () => legalHead("es", "politica-de-privacidad"),
  component: () => <LegalPage slug="politica-de-privacidad" />,
});
