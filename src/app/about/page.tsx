import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { MaskedHeadline } from "@/components/motion/MaskedHeadline";
import { WhyAzvynSection } from "@/components/sections/WhyAzvynSection";
import { PromisesOrTestimonialsSection } from "@/components/sections/PromisesOrTestimonialsSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "About Azvyn AI",
  description:
    "Azvyn AI is a builder-led AI automation agency helping service businesses capture leads, answer calls 24/7, and remove repetitive manual work.",
  alternates: { canonical: `${siteConfig.url}/about` },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-hero pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface/85 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-orange-light">
              <span className="h-2 w-2 rounded-[2px] bg-brand-orange" />
              About Azvyn AI
            </span>
            <MaskedHeadline
              className="mt-5 font-heading text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-text-primary sm:text-[54px]"
              lines={[
                [{ text: "Intelligent automation. " }],
                [{ text: "Real business growth.", highlight: true }],
              ]}
            />
            <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
              Most businesses don&apos;t need another complex SaaS subscription
              or hype-filled AI pitch. They need reliable systems that pick up
              the phone, answer inquiries in seconds, keep the CRM clean, and
              never forget a follow-up.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg" className="group">
                <Link href="/free-automation-audit">
                  Book a Free Automation Audit
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/work">See Our Systems</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <WhyAzvynSection />
      <PromisesOrTestimonialsSection />
      <FinalCtaSection />
    </>
  );
}
