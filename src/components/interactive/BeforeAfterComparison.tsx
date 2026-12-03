"use client";

import * as React from "react";
import { CheckCircle2, Clock3, MoveHorizontal, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function BeforeAfterComparison() {
  const [sliderPos, setSliderPos] = React.useState(68);
  const [activeMode, setActiveMode] = React.useState<"compare" | "before" | "after">(
    "compare"
  );

  const handleModeClick = (mode: "before" | "after") => {
    setActiveMode(mode);
    setSliderPos(mode === "before" ? 8 : 92);
  };

  return (
    <div className="mt-12 rounded-[20px] border border-border bg-bg-surface/80 p-5 shadow-card sm:p-7">
      <div className="flex flex-col justify-between gap-4 border-b border-border/80 pb-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-light">
            Side-by-Side Comparison
          </p>
          <h3 className="mt-1 font-heading text-xl font-bold text-text-primary sm:text-2xl">
            Drag or toggle to compare your daily flow
          </h3>
        </div>

        {/* Accessible Toggle Buttons */}
        <div
          role="group"
          aria-label="Compare before and after automation"
          className="inline-flex rounded-xl border border-border bg-bg-deep p-1"
        >
          <button
            type="button"
            onClick={() => handleModeClick("before")}
            className={cn(
              "rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm",
              activeMode === "before" || sliderPos < 35
                ? "bg-bg-elevated text-text-primary"
                : "text-text-muted hover:text-text-primary"
            )}
          >
            Without automation
          </button>
          <button
            type="button"
            onClick={() => handleModeClick("after")}
            className={cn(
              "rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm",
              activeMode === "after" || sliderPos >= 65
                ? "bg-brand-orange text-text-primary"
                : "text-text-muted hover:text-text-primary"
            )}
          >
            With Azvyn
          </button>
        </div>
      </div>

      {/* Interactive Split Comparison Panel */}
      <div className="relative mt-6 overflow-hidden rounded-2xl border border-border bg-bg-deep">
        <div className="grid md:grid-cols-2">
          {/* Before Panel */}
          <div
            className={cn(
              "border-b border-border p-6 transition-opacity duration-200 md:border-b-0 md:border-r",
              sliderPos > 75 ? "opacity-55" : "opacity-100"
            )}
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-bg-surface text-text-muted">
                <XCircle className="h-4 w-4" />
              </span>
              <span className="font-heading text-base font-bold text-text-secondary">
                Without automation
              </span>
            </div>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">
              Leads wait. Calls go to voicemail. Spreadsheets everywhere.
              Follow-up depends on someone remembering.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs text-text-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-surface/60 px-3 py-1">
                <Clock3 className="h-3.5 w-3.5" /> Delayed replies
              </span>
              <span className="rounded-full border border-border bg-bg-surface/60 px-3 py-1">
                Manual copy-paste
              </span>
            </div>
          </div>

          {/* After Panel */}
          <div
            className={cn(
              "relative bg-gradient-surface p-6 transition-opacity duration-200",
              sliderPos < 25 ? "opacity-55" : "opacity-100"
            )}
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-orange/40 bg-bg-deep text-brand-orange">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <span className="font-heading text-base font-bold text-text-primary">
                With Azvyn
              </span>
            </div>
            <p className="mt-4 text-base leading-relaxed text-text-primary">
              Instant replies. 24/7 call answering. One connected CRM.
              Follow-up runs on autopilot.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-brand-orange/40 bg-bg-deep/70 px-3 py-1 font-medium text-orange-light">
                Always-on capture
              </span>
              <span className="rounded-full border border-border bg-bg-deep/70 px-3 py-1 text-text-secondary">
                Clean CRM pipeline
              </span>
            </div>
          </div>
        </div>

        {/* Accessible Range Slider */}
        <div className="flex items-center gap-3 border-t border-border bg-bg-surface/60 px-5 py-3">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Manual
          </span>
          <div className="relative flex flex-1 items-center">
            <MoveHorizontal
              aria-hidden="true"
              className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-text-muted"
            />
            <input
              type="range"
              min={0}
              max={100}
              value={sliderPos}
              aria-label="Comparison slider between manual workflow and Azvyn automation"
              onChange={(e) => {
                setActiveMode("compare");
                setSliderPos(Number(e.target.value));
              }}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-bg-deep accent-brand-orange"
            />
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-orange-light">
            Automated
          </span>
        </div>
      </div>
    </div>
  );
}
