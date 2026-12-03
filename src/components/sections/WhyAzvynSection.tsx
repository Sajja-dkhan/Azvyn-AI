"use client";

import { CheckCircle2, FileCode2, ShieldCheck, Target, User } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";

const proofPoints = [
  {
    title: "Outcome-first scoping",
    description: "We start with your goal, not a tool.",
    icon: Target,
  },
  {
    title: "Transparent builds",
    description: "Clear documentation and workflow diagrams you own.",
    icon: FileCode2,
  },
  {
    title: "Built to last",
    description: "Tested, monitored and supported after launch.",
    icon: ShieldCheck,
  },
  {
    title: "Honest advice",
    description: "If automation is not the right fix, we will say so.",
    icon: CheckCircle2,
  },
];

export function WhyAzvynSection() {
  return (
    <section
      id="why-azvyn"
      className="relative border-t border-border/50 bg-bg-deep/55 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Story + Founder Placeholder */}
          <Reveal className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
              <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
              WHY AZVYN AI
            </p>
            <h2 className="mt-3 font-heading text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-text-primary sm:text-[40px]">
              A builder-led partner, not a ticket queue.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
              You work directly with the person who designs and builds your
              automation. No hand-offs, no jargon, just systems that save time
              and bring in more booked appointments.
            </p>

            {/* Founder Placeholder Card */}
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-border bg-bg-surface/85 p-5 shadow-card">
              <div
                aria-label="Founder photo placeholder"
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-dashed border-brand-orange/45 bg-bg-deep text-text-muted"
              >
                <User className="h-7 w-7 text-orange-light" />
              </div>
              <div className="min-w-0">
                <p className="font-heading text-base font-bold text-text-primary">
                  [PLACEHOLDER: Founder Name]
                </p>
                <p className="mt-1 text-xs leading-relaxed text-text-muted sm:text-sm">
                  [PLACEHOLDER: Founder photo + one-line background on building AI
                  and CRM automation systems.]
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: 4 Proof Points */}
          <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {proofPoints.map((point) => {
              const Icon = point.icon;
              return (
                <RevealItem key={point.title}>
                  <SpotlightCard className="h-full p-6">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-bg-deep/85 text-brand-orange">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-text-primary">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {point.description}
                    </p>
                  </SpotlightCard>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
