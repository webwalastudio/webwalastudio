import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { CalendarCheck } from "lucide-react";
import { getBlogPostBySlug, type BlogPost } from "../data/blog-posts.generated";
import { useSeoMeta, useJsonLd } from "../hooks/useSeoMeta";
import { buildBlogPostingSchema, buildBreadcrumbSchema } from "../lib/schema";
import PageShell, { useContactModal } from "../components/PageShell";
import { RevealText } from "../components/fx";
import { getServiceBySlug, type ServicePageData } from "../data/services";
import { BLOG_RELATED_SERVICES, DEFAULT_RELATED_SERVICES, BLOG_TOP_CTA } from "../data/blogMeta";
import WhatsAppButton from "../components/WhatsAppButton";

/** Splits post HTML just before its first <h2>, so a CTA can sit after the intro. */
function splitAtFirstHeading(html: string): [string, string] {
  const i = html.indexOf("<h2");
  return i === -1 ? [html, ""] : [html.slice(0, i), html.slice(i)];
}

function TopCta({ heading, body, slug }: { heading: string; body: string; slug: string }) {
  const { openContact } = useContactModal();
  return (
    <aside
      aria-label="Talk to Webwala Studio"
      className="max-w-[720px] mx-auto bg-white"
      style={{ border: "1.5px solid #E0E7FF", borderRadius: 16, padding: "22px 24px", margin: "8px auto 36px" }}
    >
      <p className="font-display font-extrabold" style={{ fontSize: 18, color: "#1E1B4B", marginBottom: 6 }}>
        {heading}
      </p>
      <p className="font-sans" style={{ fontSize: 15, color: "#4B5563", lineHeight: 1.65, marginBottom: 16 }}>
        {body}
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <WhatsAppButton ctaLocation="blog_top" size="sm" />
        <button
          onClick={() => openContact(null, "blog_top")}
          className="inline-flex items-center gap-2 font-sans font-bold hover:underline"
          style={{ fontSize: 14, color: "#7C3AED" }}
        >
          <CalendarCheck className="h-4 w-4" />
          Or book a free 15-minute call
        </button>
      </div>
    </aside>
  );
}

function getRelatedServices(postSlug: string): ServicePageData[] {
  const slugs = BLOG_RELATED_SERVICES[postSlug] ?? DEFAULT_RELATED_SERVICES;
  return slugs.map(getServiceBySlug).filter((s): s is ServicePageData => Boolean(s));
}

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

function NotFoundContent() {
  return (
    <section className="relative overflow-hidden text-center" style={{ padding: "160px 5% 120px" }}>
      <div className="relative z-10 max-w-xl mx-auto">
        <h1 className="font-display font-black mb-5" style={{ fontSize: "clamp(30px, 4.2vw, 48px)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "#1E1B4B" }}>
          Post not found
        </h1>
        <Link
          to="/blog"
          className="btn-shine btn-gradient inline-flex items-center justify-center gap-2 font-sans font-bold"
          style={{ fontSize: 15, padding: "14px 32px", borderRadius: 50, textDecoration: "none" }}
        >
          View all posts
        </Link>
      </div>
    </section>
  );
}

function BlogPostContent({ post }: { post: BlogPost }) {
  const { openContact } = useContactModal();
  const topCta = BLOG_TOP_CTA[post.slug];
  const [introHtml, restHtml] = splitAtFirstHeading(post.contentHtml);

  useSeoMeta({ title: `${post.title} | Webwala Studio`, description: post.metaDescription, path: `/blog/${post.slug}` });
  useJsonLd([
    buildBlogPostingSchema({ title: post.title, description: post.metaDescription, path: `/blog/${post.slug}`, datePublished: post.date, dateModified: post.updated }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
  ]);

  return (
    <>
      <section
        className="relative overflow-hidden text-center"
        style={{
          padding: "140px 5% 60px",
          background: "linear-gradient(160deg, #EFF6FF 0%, #F5F3FF 50%, #EDE9FE 100%)",
        }}
      >

        <div className="relative z-10 max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <span className="section-label">{formatDate(post.date)}</span>
            <RevealText as="h1" text={`${post.title}`} className="font-display font-black mb-4" style={{ fontSize: "clamp(32px, 4.6vw, 54px)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "#1E1B4B" }} />
            <p className="font-sans" style={{ fontSize: 16, color: "#4B5563", lineHeight: 1.7 }}>
              {post.excerpt}
            </p>
          </motion.div>
        </div>
      </section>

      <section style={{ padding: "50px 5% 80px", background: "#F8FAFF" }}>
        {topCta ? (
          <>
            <div className="max-w-[720px] mx-auto blog-prose" dangerouslySetInnerHTML={{ __html: introHtml }} />
            <TopCta {...topCta} slug={post.slug} />
            <div className="max-w-[720px] mx-auto blog-prose" dangerouslySetInnerHTML={{ __html: restHtml }} />
          </>
        ) : (
          <div
            className="max-w-[720px] mx-auto blog-prose"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        )}

        <nav aria-labelledby="related-services-heading" className="max-w-[720px] mx-auto" style={{ marginTop: 56, paddingTop: 32, borderTop: "1.5px solid #E0E7FF" }}>
          <h2 id="related-services-heading" className="font-display font-extrabold" style={{ fontSize: 20, color: "#1E1B4B", marginBottom: 16 }}>
            Related services
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {getRelatedServices(post.slug).map((service) => {
              const Icon = service.icon;
              return (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="flex items-start gap-3 bg-white transition-shadow hover:shadow-[0_12px_32px_rgba(99,102,241,0.14)]"
                    style={{ border: "1.5px solid #E0E7FF", borderRadius: 14, padding: 16, textDecoration: "none", height: "100%" }}
                  >
                    <Icon className="h-5 w-5 shrink-0" style={{ color: "#7C3AED", marginTop: 2 }} />
                    <span>
                      <span className="block font-sans font-bold" style={{ fontSize: 15, color: "#1E1B4B" }}>
                        {service.title} websites →
                      </span>
                      <span className="block font-sans" style={{ fontSize: 13.5, color: "#4B5563", lineHeight: 1.55, marginTop: 4 }}>
                        {service.shortDescription}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="font-sans" style={{ fontSize: 14, marginTop: 16 }}>
            <Link to="/services" className="font-bold hover:underline" style={{ color: "#7C3AED" }}>
              Browse all website services
            </Link>
          </p>
        </nav>
      </section>

      <section
        className="relative overflow-hidden text-center"
        style={{
          padding: "80px 5% 100px",
          background: "linear-gradient(160deg, #EFF6FF 0%, #F5F3FF 50%, #EDE9FE 100%)",
          borderTop: "1.5px solid #E0E7FF",
        }}
      >
        <div className="relative z-10 max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <span className="section-label">READY TO START</span>
            <RevealText text="Ready to talk specifics?" className="font-display font-black mb-4" style={{ fontSize: "clamp(30px, 4.2vw, 48px)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "#1E1B4B" }} />
            <p className="font-sans mb-8" style={{ fontSize: 16, color: "#4B5563", lineHeight: 1.7 }}>
              Book a free 15-minute call — we'll answer any questions this raised for your specific business.
            </p>
            <button
              onClick={() => openContact()}
              className="btn-shine btn-gradient inline-flex items-center justify-center gap-2 font-sans font-bold"
              style={{ fontSize: 15, padding: "14px 32px", borderRadius: 50 }}
            >
              <CalendarCheck className="h-5 w-5" />
              Book a Free Consultation
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  return (
    <PageShell floatingCtaLocation="blog_post">
      {post ? <BlogPostContent post={post} /> : <NotFoundContent />}
    </PageShell>
  );
}
