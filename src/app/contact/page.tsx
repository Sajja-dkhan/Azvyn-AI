import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/interactive/ContactForm";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl, siteConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "Contact Azvyn AI",
  description:
    "Reach Azvyn AI via our contact form, WhatsApp, or email to discuss AI voice agents, chatbots, GoHighLevel, and workflow automation.",
  alternates: { canonical: `${siteConfig.url}/contact` },
};

export default function ContactPage() {
  return (
    <section className="bg-gradient-hero pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface/85 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-orange-light">
              <span className="h-2 w-2 rounded-[2px] bg-brand-orange" />
              Get in Touch
            </span>
            <h1 className="mt-5 font-heading text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-text-primary sm:text-[48px]">
              Let&apos;s talk about what to automate first.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">
              Send a quick note here, message us directly on WhatsApp, or{" "}
              <Link
                href="/free-automation-audit"
                className="font-semibold text-orange-light underline"
              >
                request a free automation audit
              </Link>
              .
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-border bg-bg-surface/75 p-5">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-text-primary">
                  <Mail className="h-4 w-4 text-brand-orange" />
                  <span>{siteConfig.email}</span>
                </div>
                <div className="mt-3 flex items-center gap-2.5 text-xs text-text-muted">
                  <Clock className="h-4 w-4 text-brand-orange" />
                  <span>{siteConfig.workingHours}</span>
                </div>
              </div>

              <Button asChild variant="secondary" size="lg" className="w-full">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4 text-brand-orange" />
                  Chat with us on WhatsApp
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
