import type { Metadata } from "next";
import { EngagementModelsSection } from "@/components/sections/EngagementModelsSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { siteConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "Engagement Models",
  description:
    "How Azvyn AI scopes automation builds—starting with a free 30-minute audit and a transparent written scope before any commitment.",
  alternates: { canonical: `${siteConfig.url}/pricing` },
};

export default function PricingStubPage() {
  return (
    <>
      <section className="bg-gradient-hero pt-32 pb-12 sm:pt-40">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
            Scoped around outcomes, never guesswork.
          </h1>
          <p className="mt-4 text-base text-text-secondary sm:text-lg">
            Every project begins with a free 30-minute audit so you get a fixed
            written scope tailored to your stack.
          </p>
        </div>
      </section>
      <EngagementModelsSection />
      <FinalCtaSection />
    </>
  );
}
