"use client";

import { BookOpen, CheckCircle2, FileText, KeyRound } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { siteConfig } from "@/lib/env";

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  result: string;
}

// Populated only once real approved client testimonials exist
const approvedTestimonials: TestimonialItem[] = [];

const promises = [
  {
    title: "Free audit, no obligation.",
    icon: CheckCircle2,
  },
  {
    title: "Clear written scope before any payment.",
    icon: FileText,
  },
  {
    title: "You own your workflows and accounts.",
    icon: KeyRound,
  },
  {
    title: "Full documentation and handover.",
    icon: BookOpen,
  },
];

export function TestimonialsSection({ items }: { items: TestimonialItem[] }) {
  if (items.length === 0) return null;

  return (
    <section
      aria-label="Client testimonials"
      className="relative border-t border-border/50 bg-bg-deep/50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-heading text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-text-primary sm:text-[40px]">
            What clients say after going live.
          </h2>
        </Reveal>
        <RevealGroup className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <RevealItem key={item.name}>
              <SpotlightCard className="h-full p-6">
                <p className="text-sm leading-relaxed text-text-secondary">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-5 border-t border-border pt-4">
                  <p className="font-heading text-sm font-bold text-text-primary">
                    {item.name}
                  </p>
                  <p className="text-xs text-text-muted">
                    {item.role} · {item.company}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-orange-light">
                    {item.result}
                  </p>
                </div>
              </SpotlightCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

export function PromisesOrTestimonialsSection() {
  if (siteConfig.flags.showTestimonials && approvedTestimonials.length > 0) {
    return <TestimonialsSection items={approvedTestimonials} />;
  }

  return (
    <section
      id="promises"
      className="relative border-t border-border/50 bg-bg-deep/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
            <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
            OUR PROMISES
          </p>
          <h2 className="mt-3 font-heading text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-text-primary sm:text-[40px]">
            What you can count on.
          </h2>
        </Reveal>

        <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((item) => {
            const Icon = item.icon;
            return (
              <RevealItem key={item.title}>
                <SpotlightCard className="h-full p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-bg-deep/85 text-brand-orange">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-text-primary">
                    {item.title}
                  </h3>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
