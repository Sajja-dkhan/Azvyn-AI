import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/env";

const industryStubs: Record<
  string,
  { title: string; summary: string; automations: string[] }
> = {
  "real-estate": {
    title: "AI Automation for Real Estate",
    summary:
      "Respond to portal and ad inquiries in seconds, qualify buyer timelines, and book property viewings automatically.",
    automations: [
      "Instant WhatsApp and SMS speed-to-lead response",
      "AI inbound call qualification from signage and ads",
      "Automated viewing bookings and CRM pipeline sync",
    ],
  },
  "dental-clinics": {
    title: "AI Automation for Dental & Clinics",
    summary:
      "Answer after-hours patient calls, handle common insurance FAQs, and cut hygiene appointment no-shows.",
    automations: [
      "24/7 after-hours AI voice receptionist",
      "Automated recall and hygiene appointment reminders",
      "New patient intake form triggers and follow-up",
    ],
  },
  "home-services": {
    title: "AI Automation for Home Services",
    summary:
      "Never lose a job while technicians are on-site—with instant missed-call text-back, estimate follow-up, and review requests.",
    automations: [
      "Sub-15-second missed-call text-back",
      "Automated pending-quote follow-up sequences",
      "Post-job Google review request workflows",
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(industryStubs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = industryStubs[slug];
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: `${siteConfig.url}/industries/${slug}` },
  };
}

export default async function IndustryStubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = industryStubs[slug];
  if (!item) notFound();

  return (
    <section className="bg-gradient-hero pt-32 pb-24 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-light">
          Industry Focus
        </span>
        <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
          {item.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
          {item.summary}
        </p>

        <div className="mt-8 rounded-2xl border border-border bg-bg-surface/85 p-6">
          <h2 className="font-heading text-lg font-bold text-text-primary">
            Core workflows we build
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
            {item.automations.map((a) => (
              <li key={a} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-brand-orange" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild size="lg" className="group">
            <Link href={`/free-automation-audit?industry=${slug}`}>
              Get a Free Audit for Your Business
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/work">See Demo Builds</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
