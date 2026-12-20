import { trackEvent } from "../lib/analytics";
import { WHATSAPP_URL } from "../lib/contact";
import WhatsAppIcon from "./WhatsAppIcon";

interface WhatsAppButtonProps {
  /** Analytics cta_location for the whatsapp_click event. */
  ctaLocation: string;
  size?: "lg" | "sm";
  /** "light" is a white bubble, for dark backgrounds (the mobile menu). */
  tone?: "navy" | "light";
  className?: string;
  onClick?: () => void;
}

/**
 * The WhatsApp CTA, drawn as a sent chat message: a bubble with a tail and two
 * "sent" ticks that turn read-receipt blue on hover or keyboard focus.
 */
export default function WhatsAppButton({ ctaLocation, size = "lg", tone = "navy", className = "", onClick }: WhatsAppButtonProps) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => { trackEvent("whatsapp_click", { cta_location: ctaLocation }); onClick?.(); }}
      className={`wa-bubble wa-bubble--${size} wa-bubble--${tone} ${className}`}
      aria-label="WhatsApp us (opens WhatsApp)"
    >
      <span className="wa-bubble-icon" aria-hidden="true">
        <WhatsAppIcon className="wa-bubble-glyph" />
      </span>
      <span className="wa-bubble-text">WhatsApp us</span>
      <svg className="wa-bubble-ticks" viewBox="0 0 18 12" aria-hidden="true">
        <path className="wa-tick wa-tick-1" d="M1 6.5l3.2 3.2L10.5 2.5" />
        <path className="wa-tick wa-tick-2" d="M7 9.2l0.5 0.5L13.8 2.5" />
      </svg>
    </a>
  );
}
