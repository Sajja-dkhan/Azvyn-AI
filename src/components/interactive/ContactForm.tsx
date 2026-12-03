"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email."),
  message: z.string().trim().min(10, "Please share a short message."),
  website: z.string().optional(), // honeypot
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const router = useRouter();
  const [submitError, setSubmitError] = React.useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          ...values,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Could not send message.");
      }
      router.push("/thank-you/contact");
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 rounded-2xl border border-border bg-bg-surface/85 p-6 shadow-card sm:p-7"
    >
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block text-sm font-medium text-text-primary"
        >
          Your Name *
        </label>
        <input
          id="contact-name"
          type="text"
          placeholder="Jordan Patel"
          className="h-11 w-full rounded-[11px] border border-border bg-bg-deep px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:outline-none"
          {...register("name")}
        />
        {errors.name && (
          <p className="mt-1 text-xs text-orange-light">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="mb-1.5 block text-sm font-medium text-text-primary"
        >
          Email Address *
        </label>
        <input
          id="contact-email"
          type="email"
          placeholder="jordan@company.com"
          className="h-11 w-full rounded-[11px] border border-border bg-bg-deep px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:outline-none"
          {...register("email")}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-orange-light">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-text-primary"
        >
          How can we help? *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="Tell us about the workflows, calls, or CRM tasks you want to automate..."
          className="w-full rounded-[11px] border border-border bg-bg-deep p-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:outline-none"
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-orange-light">
            {errors.message.message}
          </p>
        )}
      </div>

      {submitError && (
        <p className="rounded-xl border border-brand-orange/45 bg-bg-deep px-3.5 py-2.5 text-xs text-orange-light">
          {submitError}
        </p>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full group">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            Send Message
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </Button>
    </form>
  );
}
