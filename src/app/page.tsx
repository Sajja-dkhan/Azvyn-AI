import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Play } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { MaskedHeadline } from "@/components/motion/MaskedHeadline";
import { OrbitalNodeField } from "@/components/motion/OrbitalNodeField";
import { HeroWorkflowVisual } from "@/components/interactive/HeroWorkflowVisual";
import { CredibilityStrip } from "@/components/sections/CredibilityStrip";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { ServicesOverviewSection } from "@/components/sections/ServicesOverviewSection";
import { InteractiveDemoSection } from "@/components/interactive/InteractiveDemoSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { HowWeWorkSection } from "@/components/sections/HowWeWorkSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { WhyAzvynSection } from "@/components/sections/WhyAzvynSection";
import { EngagementModelsSection } from "@/components/sections/EngagementModelsSection";
import { PromisesOrTestimonialsSection } from "@/components/sections/PromisesOrTestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Button } from "@/components/ui/button";
import { homepageFaqs } from "@/data/faqs";

export default function HomePage() {
  const audioFileExists = fs.existsSync(
    path.join(process.cwd(), "public", "demo", "voice-demo.mp3")
  );

  return (
    <>
      {/* SECTION 2: HERO */}
      <section className="relative overflow-hidden bg-gradient-hero pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
        <OrbitalNodeField density={22} />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface/85 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary">
                  <span className="h-2 w-2 rounded-[2px] bg-brand-orange" />
                  AI Automation Agency
                </span>
              </Reveal>

              <MaskedHeadline
                className="mt-6 font-heading text-[38px] font-extrabold leading-[1.06] tracking-[-0.035em] text-text-primary sm:text-[54px] lg:text-[64px]"
                lines={[
                  [{ text: "AI agents and automations" }],
                  [
                    { text: "that " },
                    { text: "capture every lead", highlight: true },
                    { text: " and give" },
                  ],
                  [{ text: "your team their time back." }],
                ]}
              />

              <Reveal delay={0.2}>
                <p className="mt-6 max-w-2xl text-base leading-[1.65] text-text-secondary sm:text-lg">
                  Azvyn AI designs and builds AI voice agents, chatbots and CRM
                  workflows that answer instantly, book appointments and run
                  your repetitive work, so your team focuses on growth.
                </p>
              </Reveal>

              <Reveal delay={0.28} className="mt-8 flex flex-wrap items-center gap-4">
                <Button asChild size="lg" className="group">
                  <Link href="/free-automation-audit">
                    Get Your Free Automation Audit
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="#demo">
                    <Play className="h-4 w-4 text-brand-orange" />
                    Hear a Live AI Voice Demo
                  </Link>
                </Button>
              </Reveal>

              <Reveal
                delay={0.34}
                className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-text-muted sm:text-sm"
              >
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-orange" />
                  Built on n8n, GoHighLevel, Make, Zapier
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-orange" />
                  Free 30-minute audit
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-orange" />
                  No obligation
                </span>
              </Reveal>
            </div>

            {/* Right WorkflowVisual */}
            <div className="lg:col-span-5">
              <Reveal delay={0.18}>
                <HeroWorkflowVisual />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CREDIBILITY STRIP */}
      <CredibilityStrip />

      {/* SECTION 4: THE PROBLEM + BEFORE/AFTER */}
      <ProblemSection />

      {/* SECTION 5: SERVICES OVERVIEW */}
      <ServicesOverviewSection />

      {/* SECTION 6: INTERACTIVE DEMO */}
      <InteractiveDemoSection hasAudioFile={audioFileExists} />

      {/* SECTION 7: FEATURED PROJECTS */}
      <FeaturedProjectsSection />

      {/* SECTION 8: HOW WE WORK (LIGHT SECTION) */}
      <HowWeWorkSection />

      {/* SECTION 9: INDUSTRIES */}
      <IndustriesSection />

      {/* SECTION 10: WHY AZVYN AI */}
      <WhyAzvynSection />

      {/* SECTION 11: ENGAGEMENT MODELS */}
      <EngagementModelsSection />

      {/* SECTION 12: OUR PROMISES (OR FLAGGED TESTIMONIALS) */}
      <PromisesOrTestimonialsSection />

      {/* SECTION 13: FAQ */}
      <FaqSection faqs={homepageFaqs} />

      {/* SECTION 14: FINAL CTA */}
      <FinalCtaSection />
    </>
  );
}
