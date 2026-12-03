"use client";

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
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

const serviceCards = [
  {
    title: "AI Voice Agents & Receptionists",
    href: "/services/ai-voice-agents",
    outcome: "Answer every call, 24/7.",
    bullets: [
      "Natural-sounding inbound and outbound calls",
      "Books directly into your calendar",
      "Hands off to a human when needed",
    ],
    icon: PhoneCall,
  },
  {
    title: "AI Agents & Chatbots",
    href: "/services/ai-agents-chatbots",
    outcome: "Reply to every message instantly.",
    bullets: [
      "Website, WhatsApp and social chat",
      "Trained on your business knowledge",
      "Qualifies leads and answers FAQs",
    ],
    icon: MessageSquareCode,
  },
  {
    title: "GoHighLevel CRM Automation",
    href: "/services/gohighlevel-automation",
    outcome: "A CRM that works while you sleep.",
    bullets: [
      "Pipelines, calendars and forms set up properly",
      "Missed-call text-back and nurture sequences",
      "Review requests and reactivation campaigns",
    ],
    icon: Layers,
  },
  {
    title: "Workflow Automation",
    href: "/services/workflow-automation",
    outcome: "Connect every tool you use.",
    bullets: [
      "n8n, Make, Zapier and custom API integrations",
      "Remove manual data entry and handoffs",
      "Reliable, monitored workflows",
    ],
    icon: Workflow,
  },
  {
    title: "Lead Generation & Follow-up",
    href: "/services/lead-generation-automation",
    outcome: "Turn more leads into booked calls.",
    bullets: [
      "Instant response to every new lead",
      "Lead scoring and routing",
      "Automated reminders and nurture",
    ],
    icon: TrendingUp,
  },
];

export function ServicesOverviewSection() {
  return (
    <section
      id="services"
      className="relative border-t border-border/50 bg-bg-deep/50 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
            <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
            WHAT WE BUILD
          </p>
          <h2 className="mt-3 font-heading text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-text-primary sm:text-[42px]">
            Automation systems built around your business.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            From the first inbound call to the booked appointment and the
            follow-up that closes it.
          </p>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceCards.map((service) => {
            const Icon = service.icon;
            return (
              <RevealItem key={service.href}>
                <SpotlightCard className="h-full p-6 sm:p-7">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-bg-deep/85 text-brand-orange">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-5 font-heading text-xl font-bold text-text-primary">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-semibold text-orange-light">
                        {service.outcome}
                      </p>
                      <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
                        {service.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-border/70 pt-4">
                      <Link
                        href={service.href}
                        onClick={() =>
                          trackEvent("cta_click", {
                            location: "services_overview",
                            target: service.href,
                          })
                        }
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary transition-colors hover:text-orange-light"
                      >
                        Learn more
                        <ArrowRight className="h-4 w-4 text-brand-orange transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </RevealItem>
            );
          })}

          {/* 6th Outlined Card: Custom AI Solutions */}
          <RevealItem>
            <div className="flex h-full flex-col justify-between rounded-[18px] border border-dashed border-brand-orange/45 bg-bg-deep/40 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-brand-orange sm:p-7">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-orange/35 bg-bg-surface text-brand-orange">
                  <Sparkles className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold text-text-primary">
                  Something custom?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                  Have a process that slows your team down? We design custom AI
                  workflows around it.
                </p>
              </div>
              <div className="mt-6 pt-2">
                <Button asChild size="md" className="w-full group">
                  <Link
                    href="/free-automation-audit"
                    onClick={() =>
                      trackEvent("cta_click", {
                        location: "services_custom_card",
                        target: "/free-automation-audit",
                      })
                    }
                  >
                    Get a custom automation plan
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
