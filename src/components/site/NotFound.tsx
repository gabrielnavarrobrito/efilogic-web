import { Link } from "@tanstack/react-router";
import { useContent } from "@/lib/i18n";

export function NotFound() {
  const { UI, path } = useContent();
  return (
    <section className="wrap section-y">
      <p className="t-eyebrow">{UI.notFound.eyebrow}</p>
      <h1 className="t-h1 mt-6">{UI.notFound.title}</h1>
      <p className="t-lead mt-6 measure">{UI.notFound.text}</p>
      <Link to={path("/")} className="btn-link mt-10">
        {UI.notFound.back}
      </Link>
    </section>
  );
}
