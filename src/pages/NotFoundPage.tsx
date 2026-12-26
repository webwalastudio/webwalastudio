import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import { NOT_FOUND_TITLE } from "../routes";

const LINKS = [
  { to: "/services", label: "Services" },
  { to: "/locations", label: "Locations" },
  { to: "/blog", label: "Blog" },
  { to: "/faq", label: "FAQs" },
];

/**
 * Body of every "not found" state: unknown URLs (the "*" route, prerendered to
 * dist/404.html) and unknown slugs under /services, /locations and /blog. One
 * component everywhere, so dist/404.html hydrates cleanly on any of those paths.
 */
export function NotFoundContent() {
  // The server already answers 404 with a noindex tag (dist/404.html); this
  // covers client-side navigation to a dead link.
  useEffect(() => {
    const prevTitle = document.title;
    document.title = NOT_FOUND_TITLE;
    const robots = document.querySelector('meta[name="robots"]');
    robots?.setAttribute("content", "noindex, follow");
    return () => {
      document.title = prevTitle;
      // Real pages use index.html's default, also after landing on dist/404.html.
      robots?.setAttribute("content", "index, follow");
    };
  }, []);

  return (
    <section className="relative overflow-hidden text-center" style={{ padding: "160px 5% 120px" }}>
      <div className="relative z-10 max-w-xl mx-auto">
        <h1 className="font-display font-black mb-5" style={{ fontSize: "clamp(30px, 4.2vw, 48px)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "#1E1B4B" }}>
          Page not found
        </h1>
        <p className="font-sans mb-8" style={{ fontSize: 16, color: "#4B5563", lineHeight: 1.75 }}>
          This page doesn't exist or has moved. Try one of these instead:
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="font-sans font-semibold"
              style={{ fontSize: 15, padding: "10px 20px", borderRadius: 50, border: "1.5px solid #E0E7FF", color: "#1E1B4B", textDecoration: "none", background: "#fff" }}
            >
              {label}
            </Link>
          ))}
        </div>
        <Link
          to="/"
          className="btn-shine btn-gradient inline-flex items-center justify-center gap-2 font-sans font-bold"
          style={{ fontSize: 15, padding: "14px 32px", borderRadius: 50, textDecoration: "none" }}
        >
          Go to homepage
        </Link>
      </div>
    </section>
  );
}

export default function NotFoundPage() {
  return (
    <PageShell floatingCtaLocation="not_found">
      <NotFoundContent />
    </PageShell>
  );
}
