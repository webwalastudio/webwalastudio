// Writes public/llms.txt (https://llmstxt.org): a plain-Markdown summary of the
// site for AI assistants and answer engines. Generated from the same data the
// pages use, so new services, locations and blog posts appear automatically.
// Runs after generate-blog-data.ts and before `vite build` (see package.json),
// which copies public/ into dist/.

import fs from "fs";
import path from "path";
import { services, SERVICES_INDEX_DESCRIPTION } from "../src/data/services";
import { locations } from "../src/data/locations";
import { blogPosts } from "../src/data/blog-posts.generated";
import { faqs } from "../src/data/faqs";

const SITE_URL = "https://www.webwalastudio.com";

// Mirrors the plans in src/components/Pricing.tsx — update both together.
const plans = [
  { name: "Starter", price: "₹15,000 / $1,000", summary: "up to 5 pages, mobile responsive, contact form, 1 month free maintenance" },
  { name: "Professional", price: "₹32,000 / $1,500", summary: "up to 15 pages, advanced forms & bookings, news/blog/notice board, 2 months free maintenance" },
  { name: "Business Pro", price: "₹65,000 / $2,500", summary: "unlimited pages, e-commerce setup, payment gateway, custom integrations, 3 months free maintenance" },
];

const link = (title: string, urlPath: string, desc: string) => `- [${title}](${SITE_URL}${urlPath}): ${desc}`;

const posts = [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1));

const lines = [
  "# Webwala Studio",
  "",
  "> Web design and development agency based in Gurugram, India. We build fast, mobile-ready, SEO-ready business websites for schools, clinics, salons, restaurants, law and CA firms, real estate and e-commerce across Delhi NCR (Gurugram, Delhi, Noida, Faridabad, Ghaziabad), and for clients in the USA, Canada and UAE. Most sites go live in 7 days, with fixed pricing from ₹15,000 / $1,000.",
  "",
  "Contact: phone/WhatsApp +91 98187 26094 · email support@webwalastudio.com · Google Business Profile: https://maps.app.goo.gl/yh6dVC9XGrWq6yzw6",
  "",
  "## Pricing",
  "",
  ...plans.map((p) => `- ${p.name} — ${p.price}: ${p.summary}`),
  "",
  "## Services",
  "",
  link("All services", "/services", SERVICES_INDEX_DESCRIPTION),
  ...services.map((s) => link(s.heroHeading, `/services/${s.slug}`, s.shortDescription)),
  "",
  "## Locations",
  "",
  ...locations.map((l) => link(l.heroHeading, `/locations/${l.slug}`, l.seoDescription)),
  "",
  "## Blog",
  "",
  ...posts.map((p) => link(p.title, `/blog/${p.slug}`, p.metaDescription)),
  "",
  "## Optional",
  "",
  link("FAQs", "/faq", `Answers to ${faqs.length} common questions about pricing, timelines, process and maintenance.`),
  link("Homepage", "/", "Portfolio, client reviews, pricing and how the process works."),
  "",
];

const outPath = path.join(process.cwd(), "public", "llms.txt");
fs.writeFileSync(outPath, lines.join("\n"));
console.log(`generate-llms-txt: wrote ${outPath}`);
