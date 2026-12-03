import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { MaskedHeadline } from "@/components/motion/MaskedHeadline";
import { WorkPortfolioGrid } from "@/components/interactive/WorkPortfolioGrid";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { siteConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "Work & Automation Demos",
  description:
    "Explore Azvyn AI internal builds and demonstration automations across AI voice receptionists, GoHighLevel CRM pipelines, and n8n workflows.",
  alternates: { canonical: `${siteConfig.url}/work` },
};

export default function WorkIndexPage() {
  return (
    <>
      <section className="bg-gradient-hero pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface/85 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-orange-light">
              <span className="h-2 w-2 rounded-[2px] bg-brand-orange" />
              Our Work
            </span>
            <MaskedHeadline
              className="mt-5 font-heading text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-text-primary sm:text-[54px]"
              lines={[
                [{ text: "Real systems we have " }],
                [{ text: "designed and built.", highlight: true }],
              ]}
            />
            <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
              Every project is labelled honestly—so you always know what is an
              internal production system and what is a demonstration build using
              sample data.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border/60 bg-brand-navy py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WorkPortfolioGrid />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
