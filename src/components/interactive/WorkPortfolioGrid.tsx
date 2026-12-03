"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { projectsData } from "@/data/projects";
import { cn } from "@/lib/utils";

const serviceFilters = [
  "All Services",
  "AI Voice Agents",
  "GoHighLevel CRM",
  "Lead Gen & Workflow Automation",
];

const industryFilters = [
  "All Industries",
  "B2B Agency Operations",
  "Dental & Clinics",
  "Home Services",
];

export function WorkPortfolioGrid() {
  const [selectedService, setSelectedService] = React.useState("All Services");
  const [selectedIndustry, setSelectedIndustry] =
    React.useState("All Industries");

  const filtered = projectsData.filter((project) => {
    const matchesService =
      selectedService === "All Services" ||
      project.serviceTag === selectedService;
    const matchesIndustry =
      selectedIndustry === "All Industries" ||
      project.industry === selectedIndustry;
    return matchesService && matchesIndustry;
  });

  return (
    <div>
      {/* Filter Controls */}
      <div className="mb-10 flex flex-col gap-5 rounded-2xl border border-border bg-bg-surface/75 p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Filter by Service
          </p>
          <div className="flex flex-wrap gap-2">
            {serviceFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedService(filter)}
                className={cn(
                  "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  selectedService === filter
                    ? "border-brand-orange bg-brand-orange text-text-primary"
                    : "border-border bg-bg-deep text-text-secondary hover:border-brand-orange/45 hover:text-text-primary"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Filter by Industry
          </p>
          <div className="flex flex-wrap gap-2">
            {industryFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedIndustry(filter)}
                className={cn(
                  "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  selectedIndustry === filter
                    ? "border-brand-orange bg-brand-orange text-text-primary"
                    : "border-border bg-bg-deep text-text-secondary hover:border-brand-orange/45 hover:text-text-primary"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-bg-surface/60 p-10 text-center">
          <p className="font-heading text-lg font-bold text-text-primary">
            No builds match that exact combination yet.
          </p>
          <p className="mt-2 text-sm text-text-secondary">
            Reset the filters or book a free audit to discuss a custom workflow
            for your industry.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedService("All Services");
              setSelectedIndustry("All Industries");
            }}
            className="mt-4 rounded-lg border border-brand-orange px-4 py-2 text-xs font-semibold text-orange-light hover:bg-brand-orange hover:text-text-primary cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {filtered.map((project) => (
            <SpotlightCard key={project.slug} className="h-full p-6 sm:p-7">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="mb-5 rounded-xl border border-border bg-bg-deep/90 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                          project.label === "Internal build"
                            ? "border-brand-orange/45 bg-bg-surface text-orange-light"
                            : "border-border bg-bg-surface text-text-secondary"
                        )}
                      >
                        <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
                        {project.label}
                      </span>
                      <span className="text-[11px] text-text-muted">
                        {project.industry}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-1">
                      {project.workflowNodes.map((node, i) => (
                        <div key={node.id} className="flex flex-1 items-center">
                          <div className="flex-1 truncate rounded-lg border border-border bg-bg-surface/90 px-2 py-1.5 text-center text-[10px] font-semibold text-text-primary">
                            {node.label.replace(/^\d+\.\s*/, "").split(" ")[0]}
                          </div>
                          {i < project.workflowNodes.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="mx-0.5 h-[2px] w-2 shrink-0 bg-brand-orange/70"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <h2 className="font-heading text-xl font-bold text-text-primary">
                    {project.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                    <span className="font-semibold text-text-secondary">
                      Problem:{" "}
                    </span>
                    {project.problem}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    <span className="font-semibold text-text-primary">
                      Outcome:{" "}
                    </span>
                    {project.outcomeLine}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool.name}
                        className="rounded-md border border-border bg-bg-deep/75 px-2.5 py-1 text-[11px] font-medium text-text-secondary"
                      >
                        {tool.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-border/70 pt-4">
                  <Link
                    href={`/work/${project.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-orange-light transition-colors hover:text-brand-orange"
                  >
                    Read the breakdown
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      )}
    </div>
  );
}
