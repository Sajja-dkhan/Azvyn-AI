"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

const steps = [
  {
    number: "01",
    title: "Audit",
    description:
      "We map your process, find the biggest time and revenue leaks and prioritise what to automate first.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "You get a clear workflow plan, scope and timeline to approve before anything is built.",
  },
  {
    number: "03",
    title: "Build & test",
    description:
      "We build, connect and test against real scenarios so it works the first time.",
  },
  {
    number: "04",
    title: "Launch & support",
    description:
      "We go live, train your team and keep monitoring and improving.",
  },
];

export function HowWeWorkSection() {
  const prefersReduced = useReducedMotion();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 78%", "end 62%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="how-we-work"
      ref={containerRef}
      className="relative bg-bg-light py-16 text-text-dark sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-orange-hover">
            <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
            HOW WE WORK
          </p>
          <h2 className="mt-3 font-heading text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-text-dark sm:text-[42px]">
            From first call to live automation in four steps.
          </h2>
        </Reveal>

        {/* 4-Step Horizontal Stepper on Desktop, Vertical on Mobile */}
        <div className="relative mt-12">
          {/* Desktop horizontal connector track */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-[12%] left-[12%] hidden h-[2px] bg-border-light lg:block"
          >
            <motion.div
              className="h-full origin-left bg-gradient-orange"
              style={
                prefersReduced
                  ? { scaleX: 1 }
                  : { scaleX: lineScale }
              }
            />
          </div>

          <RevealGroup className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <RevealItem key={step.number}>
                <div className="relative flex h-full flex-col rounded-2xl border border-border-light bg-white p-6 shadow-[0_8px_28px_rgba(11,20,38,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-brand-orange/50">
                  <div className="flex items-center gap-3">
                    <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-brand-orange/35 bg-bg-light font-heading text-sm font-extrabold text-brand-orange-hover">
                      {step.number}
                    </span>
                    <span className="h-2 w-2 rounded-[2px] bg-brand-orange" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-text-dark">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-dark/75 sm:text-[15px]">
                    {step.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal
          delay={0.15}
          className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border-light pt-8 sm:flex-row sm:items-center"
        >
          <p className="text-sm font-medium text-text-dark/80">
            Most first builds go live in [PLACEHOLDER: 2-4] weeks.
          </p>
          <Button asChild size="lg" className="group">
            <Link
              href="/free-automation-audit"
              onClick={() =>
                trackEvent("cta_click", {
                  location: "how_we_work",
                  target: "/free-automation-audit",
                })
              }
            >
              Start with the free audit
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
