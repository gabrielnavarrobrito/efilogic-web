import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/site/LegalPage";

export const Route = createFileRoute("/en/legal-notice")({
  head: () => legalHead("en", "aviso-legal"),
  component: () => <LegalPage slug="aviso-legal" />,
});
