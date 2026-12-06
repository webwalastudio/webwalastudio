declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * GA4 reads these event-parameter names as traffic-source fields, so sending
 * one (e.g. `{ source: "hero" }`) overwrites the session's real source and
 * pushes visits into "Unassigned". Use a custom name like `cta_location`.
 */
type ReservedParam = "source" | "medium" | "campaign" | "term" | "content" | "campaign_id";

type EventParams = Record<string, string | number> & { [K in ReservedParam]?: never };

export function trackEvent(name: string, params?: EventParams) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}
