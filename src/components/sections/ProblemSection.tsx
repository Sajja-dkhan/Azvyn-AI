"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarX2,
  ClipboardCopy,
  ClockAlert,
  HelpCircle,
  PhoneMissed,
} from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { BeforeAfterComparison } from "@/components/interactive/BeforeAfterComparison";

const painCards = [
  {
    title: "Missed calls after hours",
    description:
      "Every unanswered call is a customer who rings your competitor next.",
    icon: PhoneMissed,
  },
  {
    title: "Slow lead response",
    description:
      "Leads go cold within minutes. Replying hours later usually means losing the deal.",
    icon: ClockAlert,
  },
  {
    title: "Manual data entry",
    description:
      "Your team copies details between tools instead of serving customers.",
    icon: ClipboardCopy,
  },
  {
    title: "No-shows and weak follow-up",
    description:
      "Without automatic reminders and follow-ups, bookings and revenue slip away.",
    icon: CalendarX2,
  },
  {
    title: "Repetitive support questions",
    description:
      "The same ten questions answered over and over, all day.",
    icon: HelpCircle,
  },
];

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="relative bg-brand-navy py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
            <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
            THE PROBLEM
          </p>
          <h2 className="mt-3 font-heading text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-text-primary sm:text-[42px]">
            Where your business is quietly losing time and money.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            Most businesses do not lose customers because of a bad service. They
            lose them to slow replies, missed calls and manual work.
          </p>
        </Reveal>

        <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {painCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <RevealItem
                key={card.title}
                className={index === 4 ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <SpotlightCard className="h-full p-6 sm:p-7">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-bg-deep/80 text-brand-orange">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-text-primary">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                    {card.description}
                  </p>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal delay={0.1}>
          <BeforeAfterComparison />
        </Reveal>

        <Reveal delay={0.15} className="mt-8 flex justify-start">
          <Link
            href="#services"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-orange-light transition-colors hover:text-brand-orange sm:text-base"
          >
            See what we automate
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
