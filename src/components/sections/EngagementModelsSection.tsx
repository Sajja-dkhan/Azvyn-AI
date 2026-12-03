"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const engagementModels = [
  {
    title: "Automation Audit & Roadmap",
    description:
      "A focused session to find your top automation opportunities and a prioritised plan.",
    bestFor: "Unsure where to start.",
    cta: "Book free audit",
    href: "/free-automation-audit",
    featured: false,
  },
  {
    title: "Project Build",
    badge: "Best for most businesses",
    description:
      "A fixed-scope build of one or more automations, tested and launched.",
    bestFor: "Clear problem to solve.",
    cta: "Discuss your project",
    href: "/free-automation-audit?engagement=project-build",
    featured: true,
  },
  {
    title: "Ongoing Partnership",
    description:
      "Monthly optimisation, new automations and priority support.",
    bestFor: "Growing teams.",
    cta: "Talk to us",
    href: "/contact?topic=partnership",
    featured: false,
  },
];

export function EngagementModelsSection() {
  return (
    <section
      id="engagement"
      className="relative border-t border-border/50 bg-brand-navy py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
            <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
            WORKING TOGETHER
          </p>
          <h2 className="mt-3 font-heading text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-text-primary sm:text-[42px]">
            Three ways to work with us.
          </h2>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 lg:grid-cols-3">
          {engagementModels.map((model) => (
            <RevealItem key={model.title}>
              <div
                className={cn(
                  "flex h-full flex-col justify-between rounded-[20px] p-6 shadow-card transition-all duration-200 hover:-translate-y-1 sm:p-7",
                  model.featured
                    ? "border border-brand-orange/65 bg-gradient-surface shadow-[0_12px_40px_rgba(0,0,0,0.22),0_0_28px_rgba(255,106,0,0.14)]"
                    : "border border-border bg-bg-surface/80 hover:border-brand-orange/40"
                )}
              >
                <div>
                  <div className="flex min-h-[28px] items-center justify-between gap-2">
                    <span className="h-2 w-2 rounded-[2px] bg-brand-orange" />
                    {model.badge && (
                      <span className="rounded-full border border-brand-orange/45 bg-bg-deep/80 px-3 py-1 text-[11px] font-semibold text-orange-light">
                        {model.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-heading text-2xl font-bold text-text-primary">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                    {model.description}
                  </p>
                  <p className="mt-5 rounded-xl border border-border/80 bg-bg-deep/65 px-3.5 py-2.5 text-xs text-text-secondary">
                    <span className="font-semibold text-orange-light">
                      Best for:{" "}
                    </span>
                    {model.bestFor}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <Button
                    asChild
                    variant={model.featured ? "primary" : "secondary"}
                    size="md"
                    className="w-full group"
                  >
                    <Link
                      href={model.href}
                      onClick={() =>
                        trackEvent("cta_click", {
                          location: "engagement_models",
                          model: model.title,
                        })
                      }
                    >
                      {model.cta}
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.14}>
          <p className="mt-8 text-center text-sm font-medium text-text-muted">
            Every engagement starts with a free audit and a written scope.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
