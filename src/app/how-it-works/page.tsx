import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { MaskedHeadline } from "@/components/motion/MaskedHeadline";
import { HowWeWorkSection } from "@/components/sections/HowWeWorkSection";
import { PromisesOrTestimonialsSection } from "@/components/sections/PromisesOrTestimonialsSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "See how Azvyn AI takes your business from a free 30-minute Automation Audit to a live, tested AI and workflow system in four structured steps.",
  alternates: { canonical: `${siteConfig.url}/how-it-works` },
};

const auditBreakdown = [
  "Walk through how calls, web leads, and follow-ups move today",
  "Spot the 2–3 bottlenecks costing the most booked appointments or hours",
  "Decide whether voice AI, chat, CRM, or workflow automation fits best",
  "Leave with a prioritized roadmap—whether we work together or not",
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="bg-gradient-hero pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface/85 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-orange-light">
                <span className="h-2 w-2 rounded-[2px] bg-brand-orange" />
                Our Delivery Process
              </span>
              <MaskedHeadline
                className="mt-5 font-heading text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-text-primary sm:text-[54px]"
                lines={[
                  [{ text: "Clarity before code. " }],
                  [{ text: "Systems you actually own.", highlight: true }],
                ]}
              />
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
                No vague retainers, black-box software, or months of waiting.
                You approve the architecture upfront, see working prototypes
                weekly, and own every workflow and credential at launch.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild size="lg" className="group">
                  <Link href="/free-automation-audit">
                    Start With Your Free Audit
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/work">View Sample Builds</Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="lg:col-span-5">
              <div className="rounded-2xl border border-border bg-bg-surface/85 p-6 shadow-card sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-orange-light">
                  What Happens on the 30-Minute Call
                </p>
                <h2 className="mt-2 font-heading text-xl font-bold text-text-primary">
                  Your Free Automation Audit
                </h2>
                <ul className="mt-5 space-y-3 text-sm text-text-secondary">
                  {auditBreakdown.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <HowWeWorkSection />
      <PromisesOrTestimonialsSection />
      <FinalCtaSection />
    </>
  );
}
