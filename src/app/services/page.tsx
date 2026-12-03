import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Layers,
  MessageSquareCode,
  PhoneCall,
  Sparkles,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { MaskedHeadline } from "@/components/motion/MaskedHeadline";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Button } from "@/components/ui/button";
import { servicesData, type ServiceData } from "@/data/services";
import { siteConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "AI Automation Services",
  description:
    "Explore Azvyn AI services: 24/7 AI voice agents, WhatsApp and web chatbots, GoHighLevel CRM automation, n8n workflows, and lead follow-up systems.",
  alternates: { canonical: `${siteConfig.url}/services` },
};

const serviceIcons: Record<ServiceData["iconName"], React.ElementType> = {
  PhoneCall,
  MessageSquareCode,
  Layers,
  Workflow,
  TrendingUp,
};

export default function ServicesHubPage() {
  return (
    <>
      <section className="bg-gradient-hero pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface/85 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-orange-light">
              <span className="h-2 w-2 rounded-[2px] bg-brand-orange" />
              Services Hub
            </span>
            <MaskedHeadline
              className="mt-5 font-heading text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-text-primary sm:text-[54px]"
              lines={[
                [{ text: "Automation systems built around " }],
                [{ text: "real business outcomes.", highlight: true }],
              ]}
            />
            <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
              Every engagement starts with the bottleneck costing you the most
              leads or hours—then pairs the right AI agents, CRM pipelines, and
              workflows to solve it cleanly.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border/60 bg-brand-navy py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service) => {
              const Icon = serviceIcons[service.iconName];
              return (
                <RevealItem key={service.slug}>
                  <SpotlightCard className="h-full p-7">
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-bg-deep text-brand-orange">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h2 className="mt-5 font-heading text-2xl font-bold text-text-primary">
                          {service.title}
                        </h2>
                        <p className="mt-2 text-sm font-semibold text-orange-light">
                          {service.cardOutcome}
                        </p>
                        <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
                          {service.cardBullets.map((b) => (
                            <li key={b} className="flex items-start gap-2.5">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-border/70 pt-4">
                        <Link
                          href={`/services/${service.slug}`}
                          className="group inline-flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-orange-light"
                        >
                          Explore {service.shortTitle}
                          <ArrowRight className="h-4 w-4 text-brand-orange transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </SpotlightCard>
                </RevealItem>
              );
            })}

            <RevealItem>
              <div className="flex h-full flex-col justify-between rounded-[18px] border border-dashed border-brand-orange/45 bg-bg-deep/50 p-7">
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-orange/35 bg-bg-surface text-brand-orange">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <h2 className="mt-5 font-heading text-2xl font-bold text-text-primary">
                    Custom AI & Multi-System Architecture
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    Need something tailored across internal ops, custom APIs, or
                    multi-location workflows? Start with a free 30-minute audit.
                  </p>
                </div>
                <div className="mt-6">
                  <Button asChild size="md" className="w-full group">
                    <Link href="/free-automation-audit">
                      Get a Custom Automation Plan
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
