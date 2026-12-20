import { createContext, useContext, useState, useCallback, lazy, Suspense, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { CalendarCheck, Phone } from "lucide-react";
import Navbar from "./Navbar";
import ScrollProgress from "./ScrollProgress";
import { trackEvent } from "../lib/analytics";
import { PHONE_HREF } from "../lib/contact";

const Footer = lazy(() => import("./Footer"));
const ContactModal = lazy(() => import("./ContactModal"));

interface ContactModalContextValue {
  /** ctaLocation overrides the analytics cta_location derived from planFocus. */
  openContact: (planFocus?: string | null, ctaLocation?: string) => void;
}

const ContactModalContext = createContext<ContactModalContextValue | null>(null);

/** Lets any content inside <PageShell> trigger the contact modal without prop-drilling. */
export function useContactModal(): ContactModalContextValue {
  const ctx = useContext(ContactModalContext);
  if (!ctx) throw new Error("useContactModal must be used within a PageShell");
  return ctx;
}

interface PageShellProps {
  children: ReactNode;
  /** Analytics cta_location tag for the floating consultation button. */
  floatingCtaLocation: string;
}

/**
 * Shared page chrome (ScrollProgress, Navbar, floating consultation button, Footer,
 * ContactModal) — every top-level route (home, FAQ, and future service/location/
 * blog pages) wraps its content in this instead of re-forking the boilerplate.
 */
export default function PageShell({ children, floatingCtaLocation }: PageShellProps) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [prefilledPlan, setPrefilledPlan] = useState<string | null>(null);

  const openContact = useCallback((planFocus: string | null = null, ctaLocation?: string) => {
    setPrefilledPlan(planFocus);
    setIsContactOpen(true);
    trackEvent("consultation_open", {
      cta_location: ctaLocation ? ctaLocation
            : planFocus?.startsWith("Final") ? "final_cta"
            : planFocus ? "pricing_card"
            : "general",
      plan: planFocus ?? "none",
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ContactModalContext.Provider value={{ openContact }}>
        <div className="relative min-h-screen bg-bg-cream selection:bg-primary/20 selection:text-brand-navy flex flex-col justify-between">
          <ScrollProgress />

          <Navbar />

          <main className="flex-1 w-full flex flex-col items-stretch">
            {children}
          </main>

          <Suspense fallback={null}>
            <Footer />
          </Suspense>

          {/* FLOATING CONSULTATION BUTTON (desktop). WhatsApp is the hero/header CTA; see CTA_VARIANT. */}
          <div className="wa-wrapper" style={{ position: "fixed", bottom: 24, right: 24, zIndex: 50 }}>
            <span className="wa-ring cta-ring" />
            <span className="wa-ring wa-ring-2 cta-ring" />
            <div
              className="wa-tooltip"
              style={{
                position: "absolute", right: "calc(100% + 10px)", top: "50%",
                transform: "translateY(-50%)",
                background: "#1E1B4B", color: "white",
                fontSize: 12, fontWeight: 700, fontFamily: "inherit",
                padding: "6px 12px", borderRadius: 20,
                whiteSpace: "nowrap", pointerEvents: "none",
                boxShadow: "0 4px 16px rgba(30,27,75,0.18)",
              }}
            >
              Book free consultation
            </div>
            <button
              type="button"
              aria-label="Book a free consultation"
              style={{ position: "relative", display: "flex" }}
              onClick={() => openContact(null, floatingCtaLocation)}
              className="btn-gradient text-white p-3.5 rounded-full shadow-xl hover:scale-110 active:scale-95 transition-transform duration-200"
            >
              <CalendarCheck className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* MOBILE ACTION BAR: replaces the floating button on phones */}
          <nav className="mobile-action-bar" aria-label="Contact Webwala Studio">
            <button
              type="button"
              onClick={() => openContact(null, "mobile_bar")}
              className="btn-gradient"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              Free Consultation
            </button>
            <a
              href={PHONE_HREF}
              onClick={() => trackEvent("phone_click", { cta_location: "mobile_bar" })}
              style={{ background: "#1E1B4B", color: "white" }}
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call Now
            </a>
          </nav>

          <Suspense fallback={null}>
            <ContactModal
              isOpen={isContactOpen}
              onClose={() => setIsContactOpen(false)}
              prefilledPlan={prefilledPlan}
            />
          </Suspense>
        </div>
      </ContactModalContext.Provider>
    </MotionConfig>
  );
}
