import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="bg-gradient-hero pt-36 pb-28 text-center">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface px-3.5 py-1 text-xs font-semibold text-orange-light">
          <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
          404 · Route Not Found
        </span>
        <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
          This workflow node doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-base text-text-secondary">
          The page you requested moved or isn&apos;t published yet. Jump back to
          the homepage or book a free 30-minute Automation Audit.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="group">
            <Link href="/free-automation-audit">
              Book Free Automation Audit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
