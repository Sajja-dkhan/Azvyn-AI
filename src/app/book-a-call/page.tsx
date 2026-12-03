import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { CalendarEmbedBox } from "@/components/interactive/CalendarEmbedBox";
import { siteConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "Book a Discovery Call",
  description:
    "Schedule a 30-minute discovery call with Azvyn AI to review your current workflows, CRM, and AI automation goals.",
  alternates: { canonical: `${siteConfig.url}/book-a-call` },
};

export default function BookACallPage() {
  return (
    <section className="bg-gradient-hero pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface/85 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-orange-light">
            <span className="h-2 w-2 rounded-[2px] bg-brand-orange" />
            Discovery Call
          </span>
          <h1 className="mt-5 font-heading text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-text-primary sm:text-[48px]">
            Book your 30-minute call.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Prefer to share your workflow bottlenecks beforehand?{" "}
            <Link
              href="/free-automation-audit"
              className="font-semibold text-orange-light underline"
            >
              Complete the 2-step audit form
            </Link>{" "}
            or pick a direct slot below.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="mt-10">
          <CalendarEmbedBox />
        </Reveal>
      </div>
    </section>
  );
}
