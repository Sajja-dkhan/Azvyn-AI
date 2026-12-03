import type { Metadata } from "next";
import { siteConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing use of the Azvyn AI website, sample demonstrations, and consulting inquiries.",
  alternates: { canonical: `${siteConfig.url}/terms` },
};

export default function TermsPage() {
  return (
    <section className="bg-brand-navy pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-orange-light">
          Legal
        </p>
        <h1 className="mt-3 font-heading text-3xl font-extrabold text-text-primary sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-text-muted">
          Last updated: November 30, 2026
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-text-secondary sm:text-base">
          <div>
            <h2 className="font-heading text-xl font-bold text-text-primary">
              1. Scope & informational content
            </h2>
            <p className="mt-2">
              All examples, workflow diagrams, voice demos, and target outcome
              ranges shown on {siteConfig.name} are illustrative demonstrations
              unless explicitly marked otherwise. Exact project deliverables,
              timelines, and fees are defined only in a signed written statement
              of work.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-text-primary">
              2. Client ownership
            </h2>
            <p className="mt-2">
              Unless otherwise specified in a separate agreement, workflows,
              prompts, and automation configurations built for paid client
              engagements inside client-owned accounts remain the property of
              the client upon full payment.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-text-primary">
              3. Third-party platforms
            </h2>
            <p className="mt-2">
              Automations rely on third-party APIs and software providers (such
              as n8n, Make, Zapier, GoHighLevel, Twilio, WhatsApp Business, and
              AI model providers), which remain subject to their respective
              terms and uptime policies.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-text-primary">
              4. Contact
            </h2>
            <p className="mt-2">
              Questions about these terms can be directed to{" "}
              {siteConfig.email}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
