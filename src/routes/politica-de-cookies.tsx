import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/site/LegalPage";

export const Route = createFileRoute("/politica-de-cookies")({
  head: () => legalHead("es", "politica-de-cookies"),
  component: () => <LegalPage slug="politica-de-cookies" />,
});
