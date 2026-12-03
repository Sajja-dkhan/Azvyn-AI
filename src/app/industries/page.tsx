import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Industry-specific AI automation workflows for real estate, dental clinics, and home service teams.",
  alternates: { canonical: `${siteConfig.url}/industries` },
};

const stubIndustries = [
  {
    slug: "real-estate",
    title: "Real Estate",
    summary: "Instant portal lead response, qualification, and viewing bookings.",
  },
  {
    slug: "dental-clinics",
    title: "Dental & Clinics",
    summary: "24/7 after-hours AI receptionist and automated patient reminders.",
  },
  {
    slug: "home-services",
    title: "Home Services",
    summary: "Missed-call text-back, quote follow-up, and automated review requests.",
  },
];

export default function IndustriesHubStubPage() {
  return (
    <section className="bg-gradient-hero pt-32 pb-24 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-light">
          Industries
        </span>
        <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
          Automation built for service-driven businesses.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-text-secondary">
          Explore our core industry workflows or book a free 30-minute audit
          tailored to your team.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {stubIndustries.map((item) => (
            <Link
              key={item.slug}
              href={`/industries/${item.slug}`}
              className="azvyn-card group flex flex-col justify-between p-6"
            >
              <div>
                <h2 className="font-heading text-xl font-bold text-text-primary group-hover:text-orange-light">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-text-secondary">
                  {item.summary}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-light">
                View workflow focus <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <Button asChild size="lg">
            <Link href="/free-automation-audit">Book a Free Audit</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
