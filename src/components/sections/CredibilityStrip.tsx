"use client";

import { Reveal } from "@/components/motion/Reveal";

const tools = [
  { name: "GoHighLevel", badge: "GHL" },
  { name: "n8n", badge: "n8n" },
  { name: "Make", badge: "M" },
  { name: "Zapier", badge: "Z" },
  { name: "OpenAI", badge: "AI" },
  { name: "Twilio", badge: "TW" },
  { name: "WhatsApp Business", badge: "WA" },
  { name: "Google Workspace", badge: "GW" },
];

function ToolBadgeItem({ name, badge }: { name: string; badge: string }) {
  return (
    <div className="group flex shrink-0 items-center gap-2.5 rounded-xl border border-transparent px-3.5 py-2 opacity-60 transition-all duration-200 hover:border-border hover:bg-bg-surface/60 hover:opacity-100">
      <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-bg-surface text-[11px] font-bold text-text-secondary transition-colors group-hover:border-brand-orange/50 group-hover:text-brand-orange">
        {badge}
      </span>
      <span className="whitespace-nowrap font-heading text-sm font-bold tracking-tight text-text-secondary transition-colors group-hover:text-text-primary">
        {name}
      </span>
    </div>
  );
}

export function CredibilityStrip() {
  return (
    <section
      aria-label="Supported automation platforms"
      className="border-y border-border/70 bg-bg-deep/75 py-8 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
            Built on the tools modern businesses already use
          </p>
        </Reveal>

        {/* Desktop static balanced grid/row */}
        <div className="mt-6 hidden flex-wrap items-center justify-center gap-x-5 gap-y-3 md:flex">
          {tools.map((tool) => (
            <ToolBadgeItem key={tool.name} name={tool.name} badge={tool.badge} />
          ))}
        </div>

        {/* Mobile slow marquee */}
        <div className="relative mt-5 overflow-hidden md:hidden">
          <div className="flex w-max animate-marquee items-center gap-4">
            {[...tools, ...tools].map((tool, index) => (
              <ToolBadgeItem
                key={`${tool.name}-${index}`}
                name={tool.name}
                badge={tool.badge}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
