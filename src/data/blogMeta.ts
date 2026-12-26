export const BLOG_INDEX_TITLE = "Blog | Webwala Studio";
export const BLOG_INDEX_DESCRIPTION = "Practical guides on website pricing, timelines, and what to build — for schools, clinics, restaurants, retailers, and businesses across Delhi NCR & internationally.";

/**
 * Service pages each blog post links to in its "Related services" block.
 * Contextual links from indexed posts help Google discover and prioritise
 * the service pages. Posts not listed get DEFAULT_RELATED_SERVICES.
 */
export const BLOG_RELATED_SERVICES: Record<string, string[]> = {
  "ca-firm-website-icai-guidelines": ["ca-accounting-firms", "law-firms", "corporate-business"],
  "master-salon-bengaluru-website-launch": ["salons-spas", "ecommerce-stores"],
  "salon-spa-website-online-booking": ["salons-spas", "medical-clinics"],
  "school-website-gurugram-checklist": ["schools-institutes"],
  "signs-clinic-needs-new-website": ["medical-clinics"],
  "gst-billing-small-business-websites": ["ecommerce-stores", "ca-accounting-firms"],
  "ecommerce-checklist-small-retailers-ncr": ["ecommerce-stores"],
  "restaurants-online-ordering-website": ["restaurants-cafes"],
};

export const DEFAULT_RELATED_SERVICES = ["corporate-business", "ecommerce-stores", "medical-clinics", "restaurants-cafes"];

/**
 * Posts that show a WhatsApp / booking box just before their first <h2>, for
 * posts where readers arrive from Google and leave before reaching the
 * end-of-post CTA. Copy is per post so it matches what the reader came for.
 */
export const BLOG_TOP_CTA: Record<string, { heading: string; body: string }> = {
  "ca-firm-website-icai-guidelines": {
    heading: "Need a website that follows ICAI's guidelines?",
    body: "We build CA firm websites with no fees, client names or testimonials on show, and still make booking an appointment easy. Ask us anything on WhatsApp.",
  },
  "where-to-hire-web-designer": {
    heading: "Comparing web designers in Delhi NCR?",
    body: "Send us your brief on WhatsApp and get a fixed quote and launch date, usually the same day. No obligation.",
  },
};
