"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { siteConfig } from "@/lib/env";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = React.useState(false);

  if (!siteConfig.flags.showAnnouncement || dismissed) {
    return null;
  }

  return (
    <div className="relative z-50 border-b border-border bg-bg-surface text-xs text-text-primary sm:text-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <div className="flex flex-1 items-center justify-center gap-2 text-center">
          <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-[2px] bg-brand-orange" />
          <p className="text-text-secondary">
            Free Automation Audit: find your top 3 automation opportunities in 30 minutes.
          </p>
          <Link
            href="/free-automation-audit"
            className="inline-flex items-center gap-1 font-semibold text-orange-light hover:text-brand-orange"
          >
            Claim audit <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="rounded-md p-1 text-text-muted transition-colors hover:bg-bg-elevated hover:text-text-primary cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
