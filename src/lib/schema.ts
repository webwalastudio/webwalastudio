const SITE_URL = "https://www.webwalastudio.com";
const SITE_NAME = "Webwala Studio";
const LOGO_URL = `${SITE_URL}/logo.png`;
const PHONE = "+91-98187-26094";

const NCR_CITIES = ["Gurugram", "Delhi", "Noida", "Faridabad", "Ghaziabad"];

/**
 * @id of the one real business entity, declared in index.html's
 * ProfessionalService block (address: Gurugram). Every other schema points
 * here instead of re-declaring the business, so Google sees one business.
 */
export const BUSINESS_ID = `${SITE_URL}/#business`;

const PROVIDER = {
  "@type": "ProfessionalService",
  "@id": BUSINESS_ID,
  name: SITE_NAME,
  url: SITE_URL,
  telephone: PHONE,
};

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export interface FaqEntry {
  q: string;
  a: string;
}

export function buildFaqPageSchema(faqs: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export interface ServiceSchemaInput {
  name: string;
  description: string;
  path: string;
}

export function buildServiceSchema({ name, description, path }: ServiceSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    name: `${name} — ${SITE_NAME}`,
    description,
    url: `${SITE_URL}${path}`,
    provider: PROVIDER,
    areaServed: NCR_CITIES.map((city) => ({ "@type": "City", name: city })),
  };
}

export interface LocationSchemaInput {
  cityName: string;
  region: string;
  path: string;
  description: string;
}

/**
 * A city page describes the service offered *in* that city, not an office there.
 * The only address is Gurugram (index.html); giving each city its own
 * PostalAddress would claim offices that don't exist, which conflicts with the
 * Google Business Profile and Google's local business guidelines.
 */
export function buildLocationSchema({ cityName, region, path, description }: LocationSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Website Design in ${cityName}`,
    serviceType: "Website design and development",
    url: `${SITE_URL}${path}`,
    description,
    provider: PROVIDER,
    areaServed: {
      "@type": "City",
      name: cityName,
      containedInPlace: { "@type": "State", name: region },
    },
  };
}

export interface BlogPostingSchemaInput {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  imageUrl?: string;
}

export function buildBlogPostingSchema({ title, description, path, datePublished, dateModified, imageUrl }: BlogPostingSchemaInput) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url,
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: LOGO_URL },
    },
    image: imageUrl ?? LOGO_URL,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}
