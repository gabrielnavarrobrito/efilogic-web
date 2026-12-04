import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/site/LegalPage";

export const Route = createFileRoute("/en/privacy-policy")({
  head: () => legalHead("en", "politica-de-privacidad"),
  component: () => <LegalPage slug="politica-de-privacidad" />,
});
