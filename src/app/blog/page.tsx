import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "Blog & Automation Guides",
  description:
    "Practical guides on AI voice agents, speed-to-lead, GoHighLevel, and workflow automation from Azvyn AI.",
  alternates: { canonical: `${siteConfig.url}/blog` },
};

export default function BlogStubPage() {
  return (
    <section className="bg-gradient-hero pt-32 pb-24 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-light">
          Resources · Coming Soon
        </span>
        <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
          Practical automation guides are on the way.
        </h1>
        <p className="mt-4 text-base text-text-secondary sm:text-lg">
          In the meantime, explore our live workflow demos or book a free
          30-minute Automation Audit for tailored recommendations.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="group">
            <Link href="/free-automation-audit">
              Book Free Automation Audit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/work">View Sample Builds</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
