import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/site/LegalPage";

export const Route = createFileRoute("/en/cookie-policy")({
  head: () => legalHead("en", "politica-de-cookies"),
  component: () => <LegalPage slug="politica-de-cookies" />,
});
