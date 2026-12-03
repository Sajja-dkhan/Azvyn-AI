import type { Metadata } from "next";
import { siteConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "Privacy & Cookie Policy",
  description:
    "How Azvyn AI collects, uses, and protects your inquiry and business automation data.",
  alternates: { canonical: `${siteConfig.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <section className="bg-brand-navy pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-orange-light">
          Legal
        </p>
        <h1 className="mt-3 font-heading text-3xl font-extrabold text-text-primary sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-text-muted">
          Last updated: November 30, 2026
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-text-secondary sm:text-base">
          <div>
            <h2 className="font-heading text-xl font-bold text-text-primary">
              1. Information we collect
            </h2>
            <p className="mt-2">
              When you submit our Free Automation Audit, Contact, or Checklist
              forms, we collect the information you voluntarily provide—such as
              your name, work email, company name, industry, and workflow notes.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-text-primary">
              2. How we use your information
            </h2>
            <p className="mt-2">
              We use your submitted details strictly to prepare your automation
              audit, respond to inquiries, schedule requested calls, and deliver
              requested checklist resources. We never sell or rent your data to
              third parties.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-text-primary">
              3. Data security & retention
            </h2>
            <p className="mt-2">
              Form submissions are transmitted over HTTPS and processed through
              our internal CRM and automation infrastructure using scoped access
              credentials. You may request deletion of your contact record at
              any time by emailing {siteConfig.email}.
            </p>
          </div>

          <div id="cookies" className="scroll-mt-28">
            <h2 className="font-heading text-xl font-bold text-text-primary">
              4. Cookie Policy
            </h2>
            <p className="mt-2">
              This site uses minimal essential storage and, when enabled via
              configuration, privacy-conscious analytics (such as Google Analytics
              4) to understand page performance and conversion flows. You can
              clear or block cookies anytime in your browser settings.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
