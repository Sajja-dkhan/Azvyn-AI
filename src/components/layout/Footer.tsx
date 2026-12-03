"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { AzvynLogo } from "@/components/layout/AzvynLogo";
import { Button } from "@/components/ui/button";
import { footerLinks } from "@/data/navigation";
import { getWhatsAppUrl, siteConfig } from "@/lib/env";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "loading" | "done" | "error">("idle");

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "newsletter",
          email: email.trim(),
          name: "Checklist Subscriber",
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer className="border-t border-border bg-bg-deep text-text-secondary">
      {/* Main 5-column block */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <AzvynLogo />
            <p className="mt-4 text-sm font-semibold text-orange-light">
              {siteConfig.tagline}
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-text-muted">
              Azvyn AI designs and builds AI voice agents, chatbots, and CRM
              workflows that capture leads, book appointments, and remove
              repetitive manual work.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Azvyn AI on LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg-surface/70 text-xs font-semibold text-text-secondary transition-colors hover:border-brand-orange/50 hover:text-text-primary"
              >
                in
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Azvyn AI on X"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg-surface/70 text-xs font-semibold text-text-secondary transition-colors hover:border-brand-orange/50 hover:text-text-primary"
              >
                X
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Azvyn AI on YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg-surface/70 text-xs font-semibold text-text-secondary transition-colors hover:border-brand-orange/50 hover:text-text-primary"
              >
                YT
              </a>
            </div>
          </div>

          {/* Link Columns (Desktop grid, Mobile collapsible details) */}
          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-5">
            <details open className="group sm:open">
              <summary className="flex cursor-pointer list-none items-center justify-between font-heading text-sm font-bold uppercase tracking-wider text-text-primary sm:cursor-default">
                Services
              </summary>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                {footerLinks.services.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-text-muted transition-colors hover:text-text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>

            <details open className="group sm:open">
              <summary className="flex cursor-pointer list-none items-center justify-between font-heading text-sm font-bold uppercase tracking-wider text-text-primary sm:cursor-default">
                Industries
              </summary>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                {footerLinks.industries.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-text-muted transition-colors hover:text-text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>

            <details open className="group sm:open">
              <summary className="flex cursor-pointer list-none items-center justify-between font-heading text-sm font-bold uppercase tracking-wider text-text-primary sm:cursor-default">
                Company
              </summary>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                {footerLinks.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-text-muted transition-colors hover:text-text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </div>

          {/* Get Started Column */}
          <div className="lg:col-span-3">
            <p className="font-heading text-sm font-bold uppercase tracking-wider text-text-primary">
              Get started
            </p>
            <div className="mt-4 space-y-3">
              <Button asChild size="md" className="w-full group">
                <Link href="/free-automation-audit">
                  Free Automation Audit
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { location: "footer" })}
                className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-orange-light"
              >
                <MessageCircle className="h-4 w-4 text-brand-orange" />
                Message on WhatsApp
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-primary"
              >
                <Mail className="h-4 w-4 text-text-muted" />
                {siteConfig.email}
              </a>
              <p className="text-xs leading-relaxed text-text-muted">
                {siteConfig.workingHours}
              </p>
            </div>
          </div>
        </div>

        {/* Compact Lead Magnet / Newsletter Strip */}
        <div className="mt-12 rounded-2xl border border-border bg-bg-surface/65 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="font-heading text-base font-bold text-text-primary">
                Get the Automation Opportunity Checklist
              </p>
              <p className="mt-1 text-xs text-text-muted sm:text-sm">
                A practical 15-point checklist to spot manual leaks across calls,
                lead follow-up, and CRM admin.
              </p>
            </div>
            {status === "done" ? (
              <div className="inline-flex items-center gap-2 rounded-xl border border-brand-orange/40 bg-bg-deep/80 px-4 py-2.5 text-sm font-medium text-orange-light">
                <CheckCircle2 className="h-4 w-4 text-brand-orange" />
                Subscribed — check your inbox shortly.
              </div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
              >
                <label htmlFor="footer-checklist-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="footer-checklist-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="h-11 flex-1 rounded-[11px] border border-border bg-bg-deep px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:outline-none"
                />
                <Button
                  type="submit"
                  size="md"
                  disabled={status === "loading"}
                  className="shrink-0"
                >
                  {status === "loading" ? "Sending..." : "Send Checklist"}
                </Button>
              </form>
            )}
          </div>
          {status === "error" && (
            <p className="mt-2 text-xs text-orange-light">
              Could not subscribe right now. Please try again or reach out via the contact page.
            </p>
          )}
        </div>

        {/* Legal Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 pb-16 text-xs text-text-muted md:flex-row md:items-center md:pb-4 md:pr-36">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© 2026 Azvyn AI. All rights reserved.</span>
            {footerLinks.legal.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="inline-flex items-center gap-2 text-text-muted">
            <ShieldCheck className="h-4 w-4 text-brand-orange" />
            <span>
              You own your workflows, credentials, and customer data.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
