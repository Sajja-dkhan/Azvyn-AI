"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Clock,
  Layers,
  MessageSquareCode,
  PhoneCall,
  ShieldAlert,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { MaskedHeadline } from "@/components/motion/MaskedHeadline";
import { OrbitalNodeField } from "@/components/motion/OrbitalNodeField";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { VoiceDemoPlayer } from "@/components/interactive/VoiceDemoPlayer";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Button } from "@/components/ui/button";
import { servicesData, type ServiceData } from "@/data/services";
import { getProjectBySlug } from "@/data/projects";
import { siteConfig } from "@/lib/env";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const serviceIcons: Record<ServiceData["iconName"], React.ElementType> = {
  PhoneCall,
  MessageSquareCode,
  Layers,
  Workflow,
  TrendingUp,
};

interface ServicePageTemplateProps {
  service: ServiceData;
  hasAudioFile?: boolean;
}

export function ServicePageTemplate({
  service,
  hasAudioFile = false,
}: ServicePageTemplateProps) {
  const prefersReduced = useReducedMotion();
  const [showStickyCta, setShowStickyCta] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setShowStickyCta(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ServiceIcon = serviceIcons[service.iconName];
  const featuredProject = getProjectBySlug(service.featuredProjectSlug);
  const relatedServices = service.relatedServiceSlugs
    .map((slug) => servicesData.find((s) => s.slug === slug))
    .filter((s): s is ServiceData => Boolean(s));

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: "Global",
    url: `${siteConfig.url}/services/${service.slug}`,
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${siteConfig.url}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.shortTitle,
        item: `${siteConfig.url}/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-hero pt-28 pb-16 sm:pt-36 sm:pb-24">
        <OrbitalNodeField density={18} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center gap-2 text-xs text-text-muted">
            <Link href="/" className="hover:text-text-primary">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-text-primary">
              Services
            </Link>
            <span>/</span>
            <span className="text-orange-light">{service.shortTitle}</span>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className={cn(service.leadWithAudioDemo ? "lg:col-span-6" : "lg:col-span-7")}>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface/85 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary">
                  <ServiceIcon className="h-3.5 w-3.5 text-brand-orange" />
                  {service.heroBadge}
                </span>
              </Reveal>

              <MaskedHeadline
                className="mt-5 font-heading text-[36px] font-extrabold leading-[1.07] tracking-[-0.03em] text-text-primary sm:text-[50px] lg:text-[56px]"
                lines={[[{ text: service.h1 }]]}
              />

              <Reveal delay={0.16}>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
                  {service.heroSummary}
                </p>
              </Reveal>

              <Reveal delay={0.22} className="mt-8 flex flex-wrap items-center gap-4">
                <Button asChild size="lg" className="group">
                  <Link
                    href="/free-automation-audit"
                    onClick={() =>
                      trackEvent("cta_click", {
                        location: `service_hero_${service.slug}`,
                        target: "/free-automation-audit",
                      })
                    }
                  >
                    Get Your Free Automation Audit
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="#service-workflow">See How It Works</Link>
                </Button>
              </Reveal>
            </div>

            {/* Right Visual: Above-the-fold Voice Demo for Voice Agents OR Workflow Preview */}
            <div className={cn(service.leadWithAudioDemo ? "lg:col-span-6" : "lg:col-span-5")}>
              <Reveal delay={0.14}>
                {service.leadWithAudioDemo ? (
                  <div className="rounded-[20px] border border-border bg-bg-surface/85 p-4 shadow-card sm:p-5">
                    <VoiceDemoPlayer hasAudioFile={hasAudioFile} compact />
                  </div>
                ) : (
                  <div className="rounded-[20px] border border-border bg-bg-surface/85 p-6 shadow-card">
                    <div className="flex items-center justify-between border-b border-border pb-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-orange-light">
                        System Architecture
                      </span>
                      <span className="text-xs text-text-muted">Sample flow</span>
                    </div>
                    <div className="mt-5 space-y-3">
                      {service.workflowSteps.map((step, i) => (
                        <div
                          key={step.title}
                          className="flex items-center justify-between gap-3 rounded-xl border border-border bg-bg-deep/80 px-4 py-3"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-heading text-sm font-bold text-text-primary">
                              0{i + 1}. {step.title}
                            </p>
                            <p className="truncate text-xs text-text-muted">
                              {step.detail}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-md border border-border bg-bg-surface px-2.5 py-1 text-[11px] font-semibold text-orange-light">
                            {step.tool}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM */}
      <section className="border-t border-border/60 bg-brand-navy py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
              THE PROBLEM
            </p>
            <h2 className="mt-3 font-heading text-[28px] font-extrabold leading-[1.15] tracking-[-0.03em] text-text-primary sm:text-[38px]">
              What this system fixes for your team.
            </h2>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-6 md:grid-cols-3">
            {service.problems.map((p) => (
              <RevealItem key={p.title}>
                <SpotlightCard className="h-full p-6">
                  <h3 className="font-heading text-lg font-bold text-text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {p.detail}
                  </p>
                </SpotlightCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* 3. WHAT WE BUILD (DELIVERABLES) */}
      <section className="border-t border-border/60 bg-bg-deep/55 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
              WHAT WE BUILD
            </p>
            <h2 className="mt-3 font-heading text-[28px] font-extrabold leading-[1.15] tracking-[-0.03em] text-text-primary sm:text-[38px]">
              Concrete deliverables included in your build.
            </h2>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((item) => (
              <RevealItem key={item.title}>
                <SpotlightCard className="h-full p-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-brand-orange/40 bg-bg-deep text-brand-orange">
                    <Check className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </SpotlightCard>
              </RevealItem>
            ))}
          </RevealGroup>

          {service.guardrailsNote && (
            <Reveal delay={0.1} className="mt-8">
              <div className="flex items-start gap-4 rounded-2xl border border-brand-orange/40 bg-bg-surface/80 p-6">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                <div>
                  <h3 className="font-heading text-base font-bold text-text-primary">
                    Built-In Guardrails & Human Escalation
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                    {service.guardrailsNote}
                  </p>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 4. HOW IT WORKS (ANIMATED WORKFLOW DIAGRAM) */}
      <section
        id="service-workflow"
        className="border-t border-border/60 bg-brand-navy py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
              HOW IT WORKS
            </p>
            <h2 className="mt-3 font-heading text-[28px] font-extrabold leading-[1.15] tracking-[-0.03em] text-text-primary sm:text-[38px]">
              Step-by-step automation flow.
            </h2>
          </Reveal>

          <div className="relative mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {service.workflowSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="relative rounded-2xl border border-border bg-bg-surface/85 p-6 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-lg border border-brand-orange/40 bg-bg-deep px-2.5 py-1 text-xs font-bold text-orange-light">
                    Step 0{index + 1}
                  </span>
                  <span className="text-xs font-medium text-text-muted">
                    {step.tool}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-text-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {step.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUTCOMES (CLEARLY LABELLED TARGETS) */}
      <section className="border-t border-border/60 bg-bg-deep/55 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
              TARGET OUTCOMES
            </p>
            <h2 className="mt-3 font-heading text-[28px] font-extrabold leading-[1.15] tracking-[-0.03em] text-text-primary sm:text-[38px]">
              Typical operational benchmarks we design around.
            </h2>
            <p className="mt-3 text-sm text-text-muted">
              Note: Ranges below represent system design targets and typical
              operational improvements, not guaranteed financial outcomes.
            </p>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-6 md:grid-cols-3">
            {service.outcomes.map((o) => (
              <RevealItem key={o.label}>
                <div className="h-full rounded-2xl border border-border bg-bg-surface/80 p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                    {o.label}
                  </p>
                  <p className="mt-3 font-heading text-2xl font-extrabold text-orange-light sm:text-3xl">
                    {o.range}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {o.note}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* 6 & 7. USE CASES BY INDUSTRY + TOOLS & INTEGRATIONS (+ PLATFORM EXPLAINER) */}
      <section className="border-t border-border/60 bg-brand-navy py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Use Cases */}
            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
                  INDUSTRY USE CASES
                </p>
                <h2 className="mt-3 font-heading text-2xl font-extrabold text-text-primary sm:text-3xl">
                  Where teams deploy this fastest.
                </h2>
              </Reveal>
              <div className="mt-6 space-y-4">
                {service.industryUseCases.map((uc) => (
                  <Link
                    key={uc.industry}
                    href={uc.href}
                    className="group block rounded-2xl border border-border bg-bg-surface/75 p-5 transition-all hover:border-brand-orange/45"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading text-base font-bold text-text-primary group-hover:text-orange-light">
                        {uc.industry}
                      </h3>
                      <ArrowRight className="h-4 w-4 text-text-muted transition-transform group-hover:translate-x-1 group-hover:text-brand-orange" />
                    </div>
                    <p className="mt-1.5 text-sm text-text-secondary">
                      {uc.useCase}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Tools & Integrations */}
            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
                  TOOLS & INTEGRATIONS
                </p>
                <h2 className="mt-3 font-heading text-2xl font-extrabold text-text-primary sm:text-3xl">
                  Built on proven, client-owned platforms.
                </h2>
              </Reveal>
              <div className="mt-6 space-y-3">
                {service.toolsUsed.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex flex-col justify-between gap-1 rounded-2xl border border-border bg-bg-surface/75 p-5 sm:flex-row sm:items-center"
                  >
                    <span className="font-heading text-base font-bold text-text-primary">
                      {tool.name}
                    </span>
                    <span className="text-sm text-text-secondary">
                      {tool.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Optional Platform Comparison Explainer (for Workflow Automation) */}
          {service.platformComparison && (
            <Reveal delay={0.1} className="mt-14">
              <div className="rounded-2xl border border-border bg-bg-surface/80 p-6 sm:p-8">
                <h3 className="font-heading text-xl font-bold text-text-primary sm:text-2xl">
                  Which workflow platform fits your business?
                </h3>
                <div className="mt-6 grid gap-5 md:grid-cols-3">
                  {service.platformComparison.map((item) => (
                    <div
                      key={item.platform}
                      className="rounded-xl border border-border bg-bg-deep/80 p-5"
                    >
                      <p className="font-heading text-lg font-bold text-orange-light">
                        {item.platform}
                      </p>
                      <p className="mt-2 text-sm text-text-primary">
                        <span className="font-semibold">Best for: </span>
                        {item.bestFor}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-text-muted">
                        {item.tradeoff}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 8, 9 & 10. FEATURED PROJECT + TIMELINE + RELATED LINKS */}
      <section className="border-t border-border/60 bg-bg-deep/55 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Featured Build */}
            {featuredProject && (
              <div className="lg:col-span-7">
                <SpotlightCard className="h-full p-6 sm:p-8">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-orange/45 bg-bg-deep px-3 py-1 text-xs font-semibold text-orange-light">
                    {featuredProject.label}
                  </span>
                  <h2 className="mt-4 font-heading text-2xl font-bold text-text-primary">
                    Featured System: {featuredProject.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                    {featuredProject.overview}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {featuredProject.tools.map((t) => (
                      <span
                        key={t.name}
                        className="rounded-md border border-border bg-bg-deep px-2.5 py-1 text-xs text-text-secondary"
                      >
                        {t.name}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6">
                    <Link
                      href={`/work/${featuredProject.slug}`}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-orange-light hover:text-brand-orange"
                    >
                      Read the full system breakdown
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </SpotlightCard>
              </div>
            )}

            {/* Timeline & Engagement Options */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="rounded-2xl border border-border bg-bg-surface/80 p-6">
                <div className="flex items-center gap-2.5 text-orange-light">
                  <Clock className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Process & Timeline
                  </span>
                </div>
                <p className="mt-3 font-heading text-lg font-bold text-text-primary">
                  {service.timeline}
                </p>
                <p className="mt-2 text-sm text-text-secondary">
                  Audit → Architecture Blueprint → Build & Edge-Case Testing →
                  Launch & Team Handover.
                </p>
                <Link
                  href="/how-it-works"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-orange-light hover:text-brand-orange"
                >
                  See our 4-step process <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-2xl border border-border bg-bg-surface/80 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                  Explore Related Pages
                </p>
                <div className="mt-3 space-y-2.5 text-sm">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/services/${rel.slug}`}
                      className="flex items-center justify-between rounded-xl border border-border bg-bg-deep/70 px-3.5 py-2.5 font-medium text-text-primary transition-colors hover:border-brand-orange/45 hover:text-orange-light"
                    >
                      <span>{rel.shortTitle}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ))}
                  <Link
                    href={service.primaryIndustryLink.href}
                    className="flex items-center justify-between rounded-xl border border-border bg-bg-deep/70 px-3.5 py-2.5 font-medium text-text-secondary transition-colors hover:border-brand-orange/45 hover:text-orange-light"
                  >
                    <span>{service.primaryIndustryLink.label}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. SERVICE FAQ */}
      <FaqSection
        faqs={service.faqs}
        title={`${service.shortTitle} questions`}
        eyebrow="SERVICE FAQ"
      />

      {/* 12. FINAL CTA */}
      <FinalCtaSection />

      {/* Desktop/Tablet Sticky CTA after Hero */}
      <div
        className={cn(
          "fixed bottom-5 left-1/2 z-30 hidden -translate-x-1/2 transition-all duration-300 md:block",
          showStickyCta
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0"
        )}
      >
        <div className="flex items-center gap-4 rounded-full border border-border bg-brand-navy/95 py-2 pr-2 pl-5 shadow-card backdrop-blur-md">
          <span className="text-xs font-semibold text-text-secondary">
            Want {service.shortTitle} mapped to your business?
          </span>
          <Button asChild size="sm">
            <Link href="/free-automation-audit">
              Book Free Audit <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
