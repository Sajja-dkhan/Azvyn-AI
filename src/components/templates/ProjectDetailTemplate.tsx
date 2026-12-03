"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Info, Layers } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { VoiceDemoPlayer } from "@/components/interactive/VoiceDemoPlayer";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Button } from "@/components/ui/button";
import type { ProjectData } from "@/data/projects";
import { siteConfig } from "@/lib/env";
import { cn } from "@/lib/utils";

interface ProjectDetailTemplateProps {
  project: ProjectData;
  hasAudioFile?: boolean;
}

export function ProjectDetailTemplate({
  project,
  hasAudioFile = false,
}: ProjectDetailTemplateProps) {
  const [selectedNodeId, setSelectedNodeId] = React.useState(
    project.workflowNodes[0]?.id
  );
  const selectedNode =
    project.workflowNodes.find((n) => n.id === selectedNodeId) ||
    project.workflowNodes[0];

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Work",
        item: `${siteConfig.url}/work`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${siteConfig.url}/work/${project.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      {/* HEADER */}
      <section className="bg-gradient-hero pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center gap-2 text-xs text-text-muted">
            <Link href="/" className="hover:text-text-primary">
              Home
            </Link>
            <span>/</span>
            <Link href="/work" className="hover:text-text-primary">
              Work
            </Link>
            <span>/</span>
            <span className="text-orange-light">{project.title}</span>
          </div>

          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-orange/45 bg-bg-surface px-3.5 py-1 text-xs font-semibold text-orange-light">
                <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
                {project.label}
              </span>
              <span className="rounded-full border border-border bg-bg-surface/80 px-3 py-1 text-xs text-text-secondary">
                {project.industry}
              </span>
              <span className="rounded-full border border-border bg-bg-surface/80 px-3 py-1 text-xs text-text-muted">
                {project.serviceTag}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-text-primary sm:text-[50px]">
              {project.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
              {project.overview}
            </p>

            {project.isDemo && (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-brand-orange/40 bg-bg-surface/85 px-4 py-3 text-sm text-text-secondary">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <span>
                  This is a demonstration build using sample data. All timings,
                  scenarios, and workflows can be inspected live on your audit
                  call.
                </span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool.name}
                  className="rounded-lg border border-border bg-bg-deep/80 px-3 py-1.5 text-xs font-medium text-text-secondary"
                >
                  {tool.name}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROBLEM & SOLUTION */}
      <section className="border-t border-border/60 bg-brand-navy py-14 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-border bg-bg-surface/75 p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-light">
              The Problem
            </p>
            <h2 className="mt-2 font-heading text-xl font-bold text-text-primary">
              What was broken or slow
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
              {project.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-gradient-surface p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-light">
              The Solution
            </p>
            <h2 className="mt-2 font-heading text-xl font-bold text-text-primary">
              How we engineered it
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
              {project.solution}
            </p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE WORKFLOW ARCHITECTURE DIAGRAM */}
      <section className="border-t border-border/60 bg-bg-deep/55 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-light">
              Workflow Architecture
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-text-primary sm:text-3xl">
              Click any node to inspect the step logic
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {project.workflowNodes.map((node) => {
              const active = node.id === selectedNode?.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={cn(
                    "rounded-2xl border p-4 text-left transition-all cursor-pointer",
                    active
                      ? "border-brand-orange bg-bg-surface shadow-[0_0_20px_rgba(255,106,0,0.16)]"
                      : "border-border bg-bg-surface/45 hover:border-brand-orange/45"
                  )}
                >
                  <p className="text-xs font-semibold text-orange-light">
                    {node.tool}
                  </p>
                  <p className="mt-1.5 font-heading text-sm font-bold text-text-primary">
                    {node.label}
                  </p>
                </button>
              );
            })}
          </div>

          {selectedNode && (
            <div className="mt-4 rounded-2xl border border-border bg-bg-surface/90 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-light">
                <Layers className="h-4 w-4" />
                {selectedNode.label} · {selectedNode.tool}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
                {selectedNode.summary}
              </p>
            </div>
          )}

          {/* Optional Embedded Voice Demo for Voice Project */}
          {project.demoType === "voice" && (
            <div className="mt-10 rounded-2xl border border-border bg-bg-surface/85 p-5 sm:p-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-orange-light">
                Interactive Voice Sample
              </p>
              <VoiceDemoPlayer
                hasAudioFile={hasAudioFile}
                title="Dental Clinic AI Receptionist · Sample Call"
              />
            </div>
          )}
        </div>
      </section>

      {/* WALKTHROUGH + TOOLS USED */}
      <section className="border-t border-border/60 bg-brand-navy py-14 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-light">
              Automation Walkthrough
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-text-primary">
              How a real record moves end-to-end
            </h2>
            <div className="mt-6 space-y-4">
              {project.walkthroughSteps.map((ws) => (
                <div
                  key={ws.step}
                  className="rounded-2xl border border-border bg-bg-surface/70 p-5"
                >
                  <h3 className="font-heading text-base font-bold text-text-primary">
                    {ws.step}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {ws.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-light">
              Tools Used
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-text-primary">
              Platform roles
            </h2>
            <div className="mt-6 space-y-3">
              {project.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-xl border border-border bg-bg-surface/75 p-4"
                >
                  <p className="font-heading text-sm font-bold text-text-primary">
                    {tool.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-text-muted">
                    {tool.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RESULTS & WHAT WE WOULD DO NEXT */}
      <section className="border-t border-border/60 bg-bg-deep/55 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-light">
            Results & Impact
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-text-primary sm:text-3xl">
            Observed & projected performance
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {project.results.map((r) => (
              <div
                key={r.metric}
                className="rounded-2xl border border-border bg-bg-surface/80 p-6"
              >
                <span className="inline-block rounded-full border border-brand-orange/40 bg-bg-deep px-2.5 py-0.5 text-[11px] font-semibold text-orange-light">
                  {r.classification}
                </span>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
                  {r.metric}
                </p>
                <p className="mt-1.5 font-heading text-2xl font-extrabold text-text-primary">
                  {r.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                  {r.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-border bg-bg-surface/75 p-6 sm:p-7">
            <h2 className="font-heading text-xl font-bold text-text-primary">
              What we would do next
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
              {project.whatWeWouldDoNext.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-brand-orange" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="md" className="group">
                <Link href="/free-automation-audit">
                  Want something like this? Book a free audit
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="md">
                <Link href={`/services/${project.serviceSlug}`}>
                  View related service
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
