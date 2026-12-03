"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { OrbitalNodeField } from "@/components/motion/OrbitalNodeField";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/env";
import { trackEvent } from "@/lib/analytics";

export function FinalCtaSection() {
  return (
    <section
      aria-label="Free Automation Audit Call to Action"
      className="relative overflow-hidden border-t border-border bg-gradient-hero py-20 sm:py-28"
    >
      {/* Orange gradient accent strip */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-orange"
      />
      <OrbitalNodeField density={18} />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface/85 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-orange-light">
            <span className="h-2 w-2 rounded-[2px] bg-brand-orange" />
            Ready When You Are
          </span>
          <h2 className="mt-5 font-heading text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-text-primary sm:text-[46px]">
            Find your biggest automation opportunity in 30 minutes.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Book a free audit and leave with a clear, prioritised plan, whether
            you work with us or not.
          </p>
        </Reveal>

        <Reveal
          delay={0.12}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Button asChild size="lg" className="group">
            <Link
              href="/free-automation-audit"
              onClick={() =>
                trackEvent("cta_click", {
                  location: "final_cta",
                  target: "/free-automation-audit",
                })
              }
            >
              Book Your Free Audit
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { location: "final_cta" })
              }
            >
              <MessageCircle className="h-4 w-4 text-brand-orange" />
              Message us on WhatsApp
            </a>
          </Button>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="mt-6 text-xs font-medium text-text-muted sm:text-sm">
            Free. No obligation. Reply within 24 hours.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
