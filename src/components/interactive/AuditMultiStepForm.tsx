"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { CalendarEmbedBox } from "@/components/interactive/CalendarEmbedBox";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

const auditSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid work email."),
  company: z.string().trim().min(1, "Please enter your company or website."),
  industry: z.string().trim().min(1, "Please select an industry."),
  bottleneck: z
    .string()
    .trim()
    .min(8, "Briefly describe your biggest manual bottleneck."),
  tools: z.string().trim().min(1, "List the main tools you use today."),
  teamSize: z.string().trim().min(1, "Select your team size."),
  budgetRange: z.string().trim().min(1, "Select an approximate budget range."),
  timeline: z.string().trim().min(1, "Select your ideal timeline."),
  website: z.string().optional(), // honeypot
});

type AuditFormValues = z.infer<typeof auditSchema>;

export function AuditMultiStepForm({
  defaultIndustry = "",
}: {
  defaultIndustry?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [step, setStep] = React.useState<1 | 2>(1);
  const [submitted, setSubmitted] = React.useState(false);
  const [submitError, setSubmitError] = React.useState("");
  const startedTracked = React.useRef(false);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<AuditFormValues>({
    resolver: zodResolver(auditSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      industry: defaultIndustry || "",
      bottleneck: "",
      tools: "",
      teamSize: "",
      budgetRange: "",
      timeline: "",
      website: "",
    },
  });

  const handleFirstInteraction = () => {
    if (!startedTracked.current) {
      startedTracked.current = true;
      trackEvent("audit_form_start", { step: 1 });
    }
  };

  const goToStep2 = async () => {
    const valid = await trigger(["name", "email"]);
    if (valid) {
      setStep(2);
    }
  };

  const onSubmit = async (values: AuditFormValues) => {
    setSubmitError("");
    const searchParams =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search)
        : null;

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "audit",
          ...values,
          utmSource: searchParams?.get("utm_source") || undefined,
          utmMedium: searchParams?.get("utm_medium") || undefined,
          utmCampaign: searchParams?.get("utm_campaign") || undefined,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Could not submit your audit request.");
      }

      trackEvent("audit_form_submit", {
        industry: values.industry,
        timeline: values.timeline,
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    }
  };

  if (submitted) {
    const values = getValues();
    return (
      <div className="space-y-6 rounded-[22px] border border-brand-orange/45 bg-bg-surface/90 p-6 shadow-card sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-brand-orange" />
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-text-primary">
              Audit request received, {values.name}.
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              Pick a 30-minute time slot below to lock in your Free Automation
              Audit call, or{" "}
              <Link
                href="/thank-you/audit"
                className="font-semibold text-orange-light underline"
              >
                view your next steps
              </Link>
              .
            </p>
          </div>
        </div>

        <CalendarEmbedBox leadName={values.name} leadEmail={values.email} />
      </div>
    );
  }

  return (
    <div className="rounded-[22px] border border-border bg-bg-surface/90 p-6 shadow-card sm:p-8">
      {/* Progress Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-text-muted">
          <span className="text-orange-light">Step {step} of 2</span>
          <span>
            {step === 1 ? "Your Contact Details" : "Workflow Context"}
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-bg-deep">
          <motion.div
            className="h-full bg-gradient-orange"
            initial={false}
            animate={{ width: step === 1 ? "50%" : "100%" }}
            transition={{ duration: prefersReduced ? 0 : 0.35, ease: "easeOut" }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {/* Honeypot */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          {...register("website")}
        />

        {step === 1 ? (
          <div className="space-y-4">
            <div>
              <label
                htmlFor="audit-name"
                className="mb-1.5 block text-sm font-medium text-text-primary"
              >
                Full Name *
              </label>
              <input
                id="audit-name"
                type="text"
                placeholder="Alex Morgan"
                onFocus={handleFirstInteraction}
                className="h-11 w-full rounded-[11px] border border-border bg-bg-deep px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:outline-none"
                {...register("name")}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-orange-light">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="audit-email"
                className="mb-1.5 block text-sm font-medium text-text-primary"
              >
                Work Email *
              </label>
              <input
                id="audit-email"
                type="email"
                placeholder="alex@company.com"
                onFocus={handleFirstInteraction}
                className="h-11 w-full rounded-[11px] border border-border bg-bg-deep px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:outline-none"
                {...register("email")}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-orange-light">
                  {errors.email.message}
                </p>
              )}
            </div>

            <Button
              type="button"
              onClick={goToStep2}
              size="lg"
              className="mt-2 w-full group"
            >
              Continue to Step 2
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="audit-company"
                  className="mb-1.5 block text-sm font-medium text-text-primary"
                >
                  Company / Website *
                </label>
                <input
                  id="audit-company"
                  type="text"
                  placeholder="Northstar Dental"
                  className="h-11 w-full rounded-[11px] border border-border bg-bg-deep px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:outline-none"
                  {...register("company")}
                />
                {errors.company && (
                  <p className="mt-1 text-xs text-orange-light">
                    {errors.company.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="audit-industry"
                  className="mb-1.5 block text-sm font-medium text-text-primary"
                >
                  Industry *
                </label>
                <select
                  id="audit-industry"
                  className="h-11 w-full rounded-[11px] border border-border bg-bg-deep px-3 text-sm text-text-primary focus:border-brand-orange focus:outline-none"
                  {...register("industry")}
                >
                  <option value="">Select industry...</option>
                  <option value="real-estate">Real Estate</option>
                  <option value="dental-clinics">Dental & Clinics</option>
                  <option value="home-services">Home Services</option>
                  <option value="coaches">Coaches & Consultants</option>
                  <option value="agencies">Marketing Agencies</option>
                  <option value="ecommerce">E-commerce</option>
                  <option value="other">Other Service / B2B</option>
                </select>
                {errors.industry && (
                  <p className="mt-1 text-xs text-orange-light">
                    {errors.industry.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="audit-bottleneck"
                className="mb-1.5 block text-sm font-medium text-text-primary"
              >
                What is your biggest bottleneck right now? *
              </label>
              <textarea
                id="audit-bottleneck"
                rows={3}
                placeholder="e.g., Missing after-hours phone calls, slow follow-up on web leads, manual data entry into our CRM..."
                className="w-full rounded-[11px] border border-border bg-bg-deep p-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:outline-none"
                {...register("bottleneck")}
              />
              {errors.bottleneck && (
                <p className="mt-1 text-xs text-orange-light">
                  {errors.bottleneck.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="audit-tools"
                className="mb-1.5 block text-sm font-medium text-text-primary"
              >
                Current tools / CRM used *
              </label>
              <input
                id="audit-tools"
                type="text"
                placeholder="e.g., GoHighLevel, HubSpot, Google Calendar, WhatsApp, spreadsheets"
                className="h-11 w-full rounded-[11px] border border-border bg-bg-deep px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:outline-none"
                {...register("tools")}
              />
              {errors.tools && (
                <p className="mt-1 text-xs text-orange-light">
                  {errors.tools.message}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="audit-team"
                  className="mb-1.5 block text-sm font-medium text-text-primary"
                >
                  Team Size *
                </label>
                <select
                  id="audit-team"
                  className="h-11 w-full rounded-[11px] border border-border bg-bg-deep px-3 text-sm text-text-primary focus:border-brand-orange focus:outline-none"
                  {...register("teamSize")}
                >
                  <option value="">Select...</option>
                  <option value="1-5">1–5</option>
                  <option value="6-15">6–15</option>
                  <option value="16-50">16–50</option>
                  <option value="50+">50+</option>
                </select>
                {errors.teamSize && (
                  <p className="mt-1 text-xs text-orange-light">
                    {errors.teamSize.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="audit-budget"
                  className="mb-1.5 block text-sm font-medium text-text-primary"
                >
                  Budget Range *
                </label>
                <select
                  id="audit-budget"
                  className="h-11 w-full rounded-[11px] border border-border bg-bg-deep px-3 text-sm text-text-primary focus:border-brand-orange focus:outline-none"
                  {...register("budgetRange")}
                >
                  <option value="">Select...</option>
                  <option value="exploring">Exploring / Not sure yet</option>
                  <option value="1k-3k">$1,000 – $3,000</option>
                  <option value="3k-7k">$3,000 – $7,000</option>
                  <option value="7k+">$7,000+</option>
                </select>
                {errors.budgetRange && (
                  <p className="mt-1 text-xs text-orange-light">
                    {errors.budgetRange.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="audit-timeline"
                  className="mb-1.5 block text-sm font-medium text-text-primary"
                >
                  Timeline *
                </label>
                <select
                  id="audit-timeline"
                  className="h-11 w-full rounded-[11px] border border-border bg-bg-deep px-3 text-sm text-text-primary focus:border-brand-orange focus:outline-none"
                  {...register("timeline")}
                >
                  <option value="">Select...</option>
                  <option value="asap">Immediately (This month)</option>
                  <option value="1-2-months">1–2 months</option>
                  <option value="researching">Just researching</option>
                </select>
                {errors.timeline && (
                  <p className="mt-1 text-xs text-orange-light">
                    {errors.timeline.message}
                  </p>
                )}
              </div>
            </div>

            {submitError && (
              <p className="rounded-xl border border-brand-orange/45 bg-bg-deep px-3.5 py-2.5 text-xs text-orange-light">
                {submitError}
              </p>
            )}

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={() => setStep(1)}
                className="sm:w-36"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="flex-1 group"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    Get My Free Automation Audit
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
