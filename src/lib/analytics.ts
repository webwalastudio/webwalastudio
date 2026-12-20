declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Which CTA layout the site is running. Sent with every custom event so a
 * before/after comparison can be split in GA4 (custom dimension `cta_variant`).
 *
 * - `consult_primary`: (until 2026-12-20) "Book consultation" in hero + header,
 *   WhatsApp as the floating button / phone bar. Events from then carry no
 *   `cta_variant` and show as "(not set)".
 * - `whatsapp_primary`: (from 2026-12-20) WhatsApp in hero + header,
 *   "Book free consultation" as the floating button / phone bar.
 *
 * Change this value whenever the CTA layout changes.
 */
export const CTA_VARIANT = "whatsapp_primary";

/**
 * GA4 reads these event-parameter names as traffic-source fields, so sending
 * one (e.g. `{ source: "hero" }`) overwrites the session's real source and
 * pushes visits into "Unassigned". Use a custom name like `cta_location`.
 */
type ReservedParam = "source" | "medium" | "campaign" | "term" | "content" | "campaign_id";

type EventParams = Record<string, string | number> & { [K in ReservedParam]?: never };

export function trackEvent(name: string, params?: EventParams) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, { ...params, cta_variant: CTA_VARIANT });
  }
}
