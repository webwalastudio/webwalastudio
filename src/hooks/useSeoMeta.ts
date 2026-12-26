import { useEffect } from "react";

const SITE_URL = "https://www.webwalastudio.com";

interface SeoMetaOptions {
  title: string;
  description: string;
  /** Route path this page lives at, e.g. "/" or "/faq" — used to build the canonical/OG URL. */
  path: string;
}

function swapAttr(el: Element | null, attr: string, value: string): (() => void) | null {
  if (!el) return null;
  const prev = el.getAttribute(attr) ?? "";
  el.setAttribute(attr, value);
  return () => el.setAttribute(attr, prev);
}

/**
 * Keeps document title, meta description, canonical link, and OG/Twitter tags in sync
 * during client-side route navigation. The build-time prerender script (scripts/prerender.ts)
 * patches the same tags statically per route for crawlers that don't execute JS — this hook
 * covers the SPA-navigation case so both paths agree.
 */
export function useSeoMeta({ title, description, path }: SeoMetaOptions) {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    const prevTitle = document.title;
    document.title = title;

    const restores = [
      swapAttr(document.querySelector('meta[name="description"]'), "content", description),
      swapAttr(document.querySelector('link[rel="canonical"]'), "href", url),
      swapAttr(document.querySelector('meta[property="og:url"]'), "content", url),
      swapAttr(document.querySelector('meta[property="og:title"]'), "content", title),
      swapAttr(document.querySelector('meta[property="og:description"]'), "content", description),
      swapAttr(document.querySelector('meta[name="twitter:title"]'), "content", title),
      swapAttr(document.querySelector('meta[name="twitter:description"]'), "content", description),
    ];

    return () => {
      document.title = prevTitle;
      restores.forEach((restore) => restore?.());
    };
  }, [title, description, path]);
}

/**
 * Marks a page's own JSON-LD <script> tags, both the ones scripts/prerender.ts
 * writes into the HTML and the ones this hook creates. index.html's site-wide
 * business block has no marker and is never touched.
 */
export const PAGE_JSON_LD_ATTR = "data-page-ld";

/**
 * Keeps the page's JSON-LD in <head> for the lifetime of the component.
 *
 * On a prerendered page the same blocks are already in the HTML, so this reuses
 * them instead of appending copies (Google's rendered view used to see every
 * block twice). Marked blocks that don't belong to this page are removed, and on
 * unmount this page's blocks go too, so client-side navigation never leaves the
 * previous page's schema behind. Assumes one useJsonLd call per page.
 */
export function useJsonLd(schema: object | object[]) {
  const serialized = JSON.stringify(schema);

  useEffect(() => {
    const wanted = (Array.isArray(schema) ? schema : [schema]).map((entry) => JSON.stringify(entry));
    const existing = Array.from(document.head.querySelectorAll<HTMLScriptElement>(`script[${PAGE_JSON_LD_ATTR}]`));

    const owned = wanted.map((text) => {
      const i = existing.findIndex((el) => el.text === text);
      if (i !== -1) return existing.splice(i, 1)[0];
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute(PAGE_JSON_LD_ATTR, "");
      script.text = text;
      document.head.appendChild(script);
      return script;
    });
    existing.forEach((el) => el.remove());

    return () => {
      owned.forEach((el) => el.remove());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serialized]);
}
