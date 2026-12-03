import type { Metadata } from "next";
import { CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { MaskedHeadline } from "@/components/motion/MaskedHeadline";
import { AuditMultiStepForm } from "@/components/interactive/AuditMultiStepForm";
import { siteConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "Free 30-Minute Automation Audit",
  description:
    "Book a free 30-minute Automation Audit with Azvyn AI to uncover your top lead capture, AI voice, and workflow automation opportunities.",
  alternates: { canonical: `${siteConfig.url}/free-automation-audit` },
};

export default async function FreeAutomationAuditPage({
  searchParams,
}: {
  searchParams: Promise<{ industry?: string }>;
}) {
  const { industry } = await searchParams;

  return (
    <section className="bg-gradient-hero pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <Reveal className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface/85 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-orange-light">
              <span className="h-2 w-2 rounded-[2px] bg-brand-orange" />
              Free 30-Minute Session
            </span>
            <MaskedHeadline
              className="mt-5 font-heading text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-text-primary sm:text-[48px]"
              lines={[
                [{ text: "Find your biggest " }],
                [{ text: "automation wins.", highlight: true }],
              ]}
            />
            <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
              In 30 minutes we map how leads and operations move through your
              business today and hand you a clear, prioritized plan—whether you
              work with us or not.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                <p className="text-sm text-text-secondary">
                  Identify where missed calls, slow lead response, or manual
                  data entry are costing you appointments.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                <p className="text-sm text-text-secondary">
                  Realistic timeline and transparent written scope before any
                  commitment.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                <p className="text-sm text-text-secondary">
                  Zero hard pitch—you keep the prioritized roadmap either way.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Multi-Step Form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <AuditMultiStepForm defaultIndustry={industry || ""} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
