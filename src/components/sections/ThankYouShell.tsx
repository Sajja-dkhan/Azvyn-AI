import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/env";

interface ThankYouShellProps {
  badge: string;
  title: string;
  description: string;
  nextSteps: string[];
}

export function ThankYouShell({
  badge,
  title,
  description,
  nextSteps,
}: ThankYouShellProps) {
  return (
    <section className="bg-gradient-hero pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-orange/45 bg-bg-surface px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-orange-light">
          <CheckCircle2 className="h-4 w-4 text-brand-orange" />
          {badge}
        </span>

        <h1 className="mt-6 font-heading text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-text-primary sm:text-[46px]">
          {title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
          {description}
        </p>

        <div className="mt-8 rounded-2xl border border-border bg-bg-surface/85 p-6 text-left shadow-card">
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-light">
            What Happens Next
          </p>
          <ul className="mt-4 space-y-3 text-sm text-text-secondary">
            {nextSteps.map((step, i) => (
              <li key={step} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border bg-bg-deep text-xs font-bold text-orange-light">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="md" className="group">
            <Link href="/work">
              Explore Sample Builds
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="md">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4 text-brand-orange" />
              Message on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
