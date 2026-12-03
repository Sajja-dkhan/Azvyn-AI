"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const featuredCards = [
  {
    slug: "azvyn-lead-system",
    badge: "Internal build" as const,
    title: "Azvyn lead system",
    problem: "Every enquiry needed fast, consistent follow-up.",
    outcome:
      "Form to CRM to AI qualification to booking confirmation, fully automated.",
    tools: ["n8n", "GoHighLevel", "OpenAI", "WhatsApp"],
    nodes: ["Form", "AI", "CRM", "Booked"],
  },
  {
    slug: "dental-clinic-ai-receptionist",
    badge: "Demo build" as const,
    title: "AI receptionist for a dental clinic",
    problem: "Missed calls and after-hours enquiries.",
    outcome: "Calls answered 24/7 and appointments booked automatically.",
    tools: ["Voice AI", "Twilio", "Google Calendar", "GoHighLevel"],
    nodes: ["Call", "Triage", "Slot", "SMS"],
  },
  {
    slug: "ghl-home-services-pipeline",
    badge: "Demo build" as const,
    title: "Home services lead pipeline",
    problem: "Missed calls while on the job, slow quote follow-up.",
    outcome: "Missed-call text-back, quote follow-up and review requests.",
    tools: ["GoHighLevel", "Make", "SMS"],
    nodes: ["Missed", "Text", "Quote", "Review"],
  },
];

export function FeaturedProjectsSection() {
  return (
    <section
      id="work"
      className="relative border-t border-border/50 bg-bg-deep/45 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
            <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
            OUR WORK
          </p>
          <h2 className="mt-3 font-heading text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-text-primary sm:text-[42px]">
            Real systems we have designed and built.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            Every project is labelled honestly, so you always know what is a
            client build and what is a demonstration.
          </p>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 lg:grid-cols-3">
          {featuredCards.map((project) => (
            <RevealItem key={project.slug}>
              <SpotlightCard className="h-full p-6 sm:p-7">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    {/* Workflow Thumbnail Visual */}
                    <div className="mb-5 rounded-xl border border-border bg-bg-deep/90 p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                            project.badge === "Internal build"
                              ? "border-brand-orange/45 bg-bg-surface text-orange-light"
                              : "border-border bg-bg-surface text-text-secondary"
                          )}
                        >
                          <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
                          {project.badge}
                        </span>
                        <span className="text-[11px] text-text-muted">
                          {project.badge === "Demo build" ? "Sample data" : "Live stack"}
                        </span>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-1">
                        {project.nodes.map((node, i) => (
                          <div key={node} className="flex flex-1 items-center">
                            <div className="flex-1 rounded-lg border border-border bg-bg-surface/90 px-2 py-1.5 text-center text-[11px] font-semibold text-text-primary">
                              {node}
                            </div>
                            {i < project.nodes.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="mx-0.5 h-[2px] w-2 shrink-0 bg-brand-orange/70"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <h3 className="font-heading text-xl font-bold text-text-primary">
                      {project.title}
                    </h3>

                    <div className="mt-3 space-y-2 text-sm">
                      <p className="text-text-muted">
                        <span className="font-semibold text-text-secondary">
                          Problem:{" "}
                        </span>
                        {project.problem}
                      </p>
                      <p className="text-text-secondary">
                        <span className="font-semibold text-text-primary">
                          Outcome:{" "}
                        </span>
                        {project.outcome}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-border bg-bg-deep/75 px-2.5 py-1 text-[11px] font-medium text-text-secondary"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-border/70 pt-4">
                    <Link
                      href={`/work/${project.slug}`}
                      onClick={() =>
                        trackEvent("cta_click", {
                          location: "featured_projects",
                          target: `/work/${project.slug}`,
                        })
                      }
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-orange-light transition-colors hover:text-brand-orange"
                    >
                      Read the breakdown
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.12} className="mt-10 flex justify-center">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 rounded-xl border border-border bg-bg-surface/75 px-5 py-3 text-sm font-semibold text-text-primary transition-all hover:border-brand-orange/50 hover:text-orange-light"
          >
            View all projects
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
