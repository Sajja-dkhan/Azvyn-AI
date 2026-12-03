"use client";

import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  GraduationCap,
  ShoppingBag,
  Stethoscope,
  Wrench,
} from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { trackEvent } from "@/lib/analytics";

const industries = [
  {
    name: "Real Estate",
    description: "Instant lead response and viewing bookings.",
    href: "/free-automation-audit?industry=real-estate",
    icon: Building2,
  },
  {
    name: "Dental & Clinics",
    description: "After-hours call answering and fewer no-shows.",
    href: "/free-automation-audit?industry=dental-clinics",
    icon: Stethoscope,
  },
  {
    name: "Home Services",
    description: "Missed-call text-back and quote follow-up.",
    href: "/free-automation-audit?industry=home-services",
    icon: Wrench,
  },
  {
    name: "Coaches & Consultants",
    description: "Discovery call booking and onboarding.",
    href: "/free-automation-audit?industry=coaches",
    icon: GraduationCap,
  },
  {
    name: "Marketing Agencies",
    description: "Client onboarding and reporting automation.",
    href: "/free-automation-audit?industry=agencies",
    icon: Briefcase,
  },
  {
    name: "E-commerce",
    description: "WhatsApp order updates and support bots.",
    href: "/free-automation-audit?industry=ecommerce",
    icon: ShoppingBag,
  },
];

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="relative bg-brand-navy py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
            <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
            INDUSTRIES
          </p>
          <h2 className="mt-3 font-heading text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-text-primary sm:text-[42px]">
            Automation tailored to how your industry actually works.
          </h2>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((item) => {
            const Icon = item.icon;
            return (
              <RevealItem key={item.name}>
                <Link
                  href={item.href}
                  onClick={() =>
                    trackEvent("cta_click", {
                      location: "industries_grid",
                      industry: item.name,
                    })
                  }
                  className="group block h-full rounded-[18px] focus-visible:outline-2 focus-visible:outline-brand-orange"
                >
                  <SpotlightCard className="h-full p-6">
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-bg-deep/80 text-brand-orange">
                        <Icon className="h-5 w-5" />
                      </span>
                      <ArrowRight className="h-4 w-4 text-text-muted transition-all duration-200 group-hover:translate-x-1 group-hover:text-brand-orange" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-text-primary group-hover:text-orange-light">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                  </SpotlightCard>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
