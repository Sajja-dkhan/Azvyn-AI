"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  CalendarCheck2,
  Database,
  MessageSquare,
  PhoneIncoming,
  Sparkles,
} from "lucide-react";

const workflowNodes = [
  {
    id: "lead",
    title: "New lead",
    subtitle: "Call / form / WhatsApp",
    icon: PhoneIncoming,
    xOffset: "lg:translate-x-0",
  },
  {
    id: "qualify",
    title: "AI Agent qualifies",
    subtitle: "Intent, service & urgency",
    icon: Bot,
    xOffset: "lg:translate-x-6",
  },
  {
    id: "crm",
    title: "CRM updated",
    subtitle: "Contact + stage synced",
    icon: Database,
    xOffset: "lg:translate-x-2",
  },
  {
    id: "booked",
    title: "Appointment booked",
    subtitle: "Live calendar slot locked",
    icon: CalendarCheck2,
    xOffset: "lg:translate-x-6",
  },
  {
    id: "followup",
    title: "Follow-up sent",
    subtitle: "SMS + WhatsApp reminder",
    icon: MessageSquare,
    xOffset: "lg:translate-x-0",
  },
];

export function HeroWorkflowVisual() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[500px]">
      {/* Outer Glass Frame */}
      <div className="relative overflow-hidden rounded-[22px] border border-border bg-bg-surface/65 p-5 shadow-card backdrop-blur-xl sm:p-6">
        {/* Top Bar with Illustrative Chip */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[3px] bg-brand-orange" />
            <span className="font-heading text-xs font-bold uppercase tracking-wider text-text-secondary">
              Live Lead Workflow
            </span>
          </div>
          <div
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-orange/35 bg-bg-deep/80 px-3 py-1 text-[11px] font-semibold text-orange-light"
            title="Illustrative sample timing"
          >
            <Sparkles className="h-3 w-3 text-brand-orange" />
            <span>Lead responded in 8s · Illustrative</span>
          </div>
        </div>

        {/* SVG Orbital Path Backdrop */}
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 420 390"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="azvyn-orbital-stroke" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--color-brand-orange)" stopOpacity="0.25" />
                <stop offset="50%" stopColor="var(--color-orange-light)" stopOpacity="0.9" />
                <stop offset="100%" stopColor="var(--color-brand-orange)" stopOpacity="0.3" />
              </linearGradient>
            </defs>

            {/* Subtle background track */}
            <path
              d="M 42 36 C 145 78, 150 110, 74 148 C 12 180, 140 218, 66 254 C 14 282, 130 322, 46 358"
              stroke="var(--color-border)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Animated orbital swoosh path */}
            <motion.path
              d="M 42 36 C 145 78, 150 110, 74 148 C 12 180, 140 218, 66 254 C 14 282, 130 322, 46 358"
              stroke="url(#azvyn-orbital-stroke)"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: prefersReduced ? 0 : 1.5, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Traveling light dot along path */}
            {!prefersReduced && (
              <circle r="4" fill="var(--color-orange-light)">
                <animateMotion
                  dur="4.6s"
                  repeatCount="indefinite"
                  path="M 42 36 C 145 78, 150 110, 74 148 C 12 180, 140 218, 66 254 C 14 282, 130 322, 46 358"
                />
              </circle>
            )}
          </svg>

          {/* 5 Sequential Nodes */}
          <div className="relative z-10 flex flex-col gap-3">
            {workflowNodes.map((node, index) => {
              const Icon = node.icon;
              return (
                <motion.div
                  key={node.id}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: 14, scale: 0.98 }
                  }
                  animate={
                    prefersReduced
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          y: [0, -3, 0],
                          scale: 1,
                        }
                  }
                  transition={
                    prefersReduced
                      ? { duration: 0.25 }
                      : {
                          opacity: { duration: 0.45, delay: 0.14 * index },
                          scale: { duration: 0.45, delay: 0.14 * index },
                          y: {
                            delay: 1.4 + index * 0.25,
                            duration: 3.6,
                            repeat: Infinity,
                            ease: "easeInOut",
                          },
                        }
                  }
                  className={`flex items-center justify-between gap-3 rounded-2xl border border-border bg-bg-surface/95 px-4 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md transition-colors hover:border-brand-orange/45 ${node.xOffset}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-bg-deep/85 text-brand-orange">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-heading text-sm font-bold text-text-primary">
                        {node.title}
                      </p>
                      <p className="truncate text-xs text-text-muted">
                        {node.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-[2px] bg-brand-orange shadow-[0_0_8px_rgba(255,106,0,0.6)]"
                    />
                    <span className="text-[11px] font-medium text-text-muted">
                      0{index + 1}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Accent */}
        <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3 text-[11px] text-text-muted">
          <span>Sample automation architecture</span>
          <span className="font-medium text-text-secondary">
            Zero manual handoffs
          </span>
        </div>
      </div>
    </div>
  );
}
