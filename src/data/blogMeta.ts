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
