"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/env";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export function FloatingWhatsApp() {
  const [showMobileBar, setShowMobileBar] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setShowMobileBar(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Floating WhatsApp Button (desktop & tablet + raised on mobile when sticky bar shows) */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Azvyn AI on WhatsApp"
        onClick={() => trackEvent("whatsapp_click", { location: "floating_button" })}
        className={cn(
          "fixed right-4 z-40 inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface/95 px-4 py-3 text-sm font-semibold text-text-primary shadow-card backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-orange/60 hover:shadow-[0_0_24px_rgba(255,106,0,0.22)] md:bottom-6 md:right-6",
          showMobileBar ? "bottom-20 md:bottom-6" : "bottom-5"
        )}
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange text-text-primary">
          <MessageCircle className="h-3.5 w-3.5" />
        </span>
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Mobile Sticky Bottom CTA Bar (appears after hero) */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-brand-navy/95 px-4 py-3 backdrop-blur-lg transition-transform duration-300 md:hidden",
          showMobileBar ? "translate-y-0" : "translate-y-full pointer-events-none"
        )}
      >
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-heading text-xs font-bold text-text-primary">
              Free 30-Min Automation Audit
            </p>
            <p className="truncate text-[11px] text-text-muted">
              No obligation · Clear roadmap
            </p>
          </div>
          <Link
            href="/free-automation-audit"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-[10px] bg-brand-orange px-4 py-2.5 text-xs font-semibold text-text-primary shadow-[0_6px_16px_rgba(255,106,0,0.25)] active:scale-[0.98]"
          >
            Book Audit <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </>
  );
}
