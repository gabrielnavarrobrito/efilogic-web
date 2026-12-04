import { createFileRoute } from "@tanstack/react-router";
import { NotFound } from "@/components/site/NotFound";
import { PAGE_META } from "@/content/site";

// Se prerenderiza como /404.html para que Apache la sirva en rutas inexistentes.
export const Route = createFileRoute("/404")({
  head: () => ({
    meta: [{ title: PAGE_META.notFound }, { name: "robots", content: "noindex" }],
  }),
  component: NotFound,
});
