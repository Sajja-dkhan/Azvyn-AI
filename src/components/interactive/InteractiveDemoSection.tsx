"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  Database,
  FileInput,
  MessageSquare,
  RotateCcw,
  Send,
  Volume2,
  Workflow,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { VoiceDemoPlayer } from "@/components/interactive/VoiceDemoPlayer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const chatScript = [
  {
    sender: "visitor",
    text: "Hi, how much does an AI receptionist setup cost and when are you available this week?",
  },
  {
    sender: "agent",
    text: "Thanks for reaching out! Builds are scoped after a free 30-minute Automation Audit so you get an exact quote upfront. We have openings tomorrow at 11:00 AM or Thursday at 2:00 PM.",
  },
  {
    sender: "visitor",
    text: "Thursday at 2 PM works. Do you need my details?",
  },
  {
    sender: "agent",
    text: "Yes please—what is your name and best phone number for the confirmation?",
  },
  {
    sender: "visitor",
    text: "Daniel Brooks · +1 (555) 234-8910",
  },
  {
    sender: "agent",
    text: "Booked for Thursday at 2:00 PM, Daniel. I've sent your calendar invite and WhatsApp confirmation.",
  },
];

const workflowCanvasNodes = [
  {
    id: "form",
    title: "Form submitted",
    tool: "Website / Audit Form",
    icon: FileInput,
    detail:
      "Webhook receives lead fields, UTM parameters, and timestamp with honeypot spam validation.",
    payload: "lead.email, lead.bottleneck, utm_campaign",
  },
  {
    id: "qualify",
    title: "AI qualifies",
    tool: "OpenAI + n8n",
    icon: Bot,
    detail:
      "Evaluates stated bottleneck, team size, and urgency to produce a structured pre-call summary and fit score.",
    payload: "fitScore: 'High', summary: '24/7 call capture'",
  },
  {
    id: "crm",
    title: "CRM contact created",
    tool: "GoHighLevel",
    icon: Database,
    detail:
      "Upserts contact without duplicates, sets pipeline stage to 'Audit Requested', and attaches qualification notes.",
    payload: "pipelineStage: 'audit_requested'",
  },
  {
    id: "calendar",
    title: "Calendar booking",
    tool: "Cal.com / GHL Calendar",
    icon: CalendarCheck,
    detail:
      "Displays available slots immediately after submission and pauses outbound chase sequence once booked.",
    payload: "slotConfirmed: 'Thu 2:00 PM'",
  },
  {
    id: "confirm",
    title: "Confirmation sent",
    tool: "WhatsApp + Email",
    icon: Send,
    detail:
      "Sends instant confirmation via WhatsApp and email plus scheduled 24h and 1h reminders.",
    payload: "status: 'delivered_whatsapp_email'",
  },
];

export function InteractiveDemoSection({
  hasAudioFile = false,
}: {
  hasAudioFile?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = React.useState("voice");

  // Chat Demo State (auto-types when scrolled into view)
  const chatContainerRef = React.useRef<HTMLDivElement>(null);
  const chatInView = useInView(chatContainerRef, { once: true, amount: 0.25 });
  const [visibleMessages, setVisibleMessages] = React.useState(1);
  const [chatStarted, setChatStarted] = React.useState(false);
  const isChatActive = chatStarted || (activeTab === "chat" && chatInView);
  const displayedMessages = prefersReduced ? chatScript.length : visibleMessages;

  React.useEffect(() => {
    if (!isChatActive || prefersReduced || visibleMessages >= chatScript.length) {
      return;
    }

    const timer = window.setTimeout(() => {
      setVisibleMessages((prev) => Math.min(prev + 1, chatScript.length));
    }, 1050);

    return () => window.clearTimeout(timer);
  }, [isChatActive, visibleMessages, prefersReduced]);

  const replayChat = () => {
    trackEvent("demo_interaction", { tab: "chatbot", action: "replay" });
    setVisibleMessages(1);
    setChatStarted(true);
  };

  // Workflow Canvas State
  const [selectedNodeId, setSelectedNodeId] = React.useState(workflowCanvasNodes[0].id);
  const selectedNode =
    workflowCanvasNodes.find((n) => n.id === selectedNodeId) ||
    workflowCanvasNodes[0];

  return (
    <section
      id="demo"
      className="relative border-t border-border/50 bg-brand-navy py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
            <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
            SEE IT IN ACTION
          </p>
          <h2 className="mt-3 font-heading text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-text-primary sm:text-[42px]">
            Don&apos;t take our word for it. Try it.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            Listen to an AI receptionist handle a real-style call, watch a
            chatbot qualify a lead, and see how a workflow moves data between
            tools.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <Tabs
            value={activeTab}
            onValueChange={(val) => {
              setActiveTab(val);
              trackEvent("demo_interaction", { tab: val, action: "switch_tab" });
            }}
            className="rounded-[22px] border border-border bg-bg-surface/85 p-5 shadow-card sm:p-7"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 lg:flex-row lg:items-center">
              <TabsList className="grid w-full grid-cols-3 lg:w-auto">
                <TabsTrigger value="voice">
                  <Volume2 className="h-4 w-4" />
                  <span>Voice Agent</span>
                </TabsTrigger>
                <TabsTrigger value="chat">
                  <MessageSquare className="h-4 w-4" />
                  <span>Chatbot</span>
                </TabsTrigger>
                <TabsTrigger value="workflow">
                  <Workflow className="h-4 w-4" />
                  <span>Workflow</span>
                </TabsTrigger>
              </TabsList>

              <p className="text-xs font-medium text-text-muted">
                Demonstration with sample data.
              </p>
            </div>

            {/* TAB 1: VOICE AGENT */}
            <TabsContent value="voice" className="mt-6">
              <VoiceDemoPlayer hasAudioFile={hasAudioFile} />
            </TabsContent>

            {/* TAB 2: CHATBOT */}
            <TabsContent value="chat" className="mt-6">
              <div
                ref={chatContainerRef}
                className="rounded-2xl border border-border bg-bg-deep/85 p-5 sm:p-6"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-orange/40 bg-bg-surface text-brand-orange">
                      <Bot className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-heading text-sm font-bold text-text-primary">
                        Azvyn Qualification Assistant
                      </p>
                      <p className="text-xs text-text-muted">
                        Knowledge-base grounded · Auto-booking enabled
                      </p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={replayChat}
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Replay Chat
                  </Button>
                </div>

                <div className="space-y-3">
                  {chatScript.slice(0, displayedMessages).map((msg, idx) => {
                    const isAgent = msg.sender === "agent";
                    return (
                      <motion.div
                        key={idx}
                        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.28 }}
                        className={cn(
                          "flex",
                          isAgent ? "justify-start" : "justify-end"
                        )}
                      >
                        <div
                          className={cn(
                            "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%]",
                            isAgent
                              ? "border border-border bg-bg-surface text-text-primary"
                              : "bg-brand-orange text-text-primary"
                          )}
                        >
                          <p className="mb-1 text-[10px] font-bold uppercase tracking-wider opacity-75">
                            {isAgent ? "AI Agent" : "Visitor"}
                          </p>
                          <p>{msg.text}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </TabsContent>

            {/* TAB 3: WORKFLOW CANVAS */}
            <TabsContent value="workflow" className="mt-6">
              <div className="rounded-2xl border border-border bg-bg-deep/85 p-5 sm:p-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-text-muted">
                  Click any node to inspect what happens behind the scenes
                </p>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {workflowCanvasNodes.map((node, index) => {
                    const Icon = node.icon;
                    const active = node.id === selectedNode.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => {
                          setSelectedNodeId(node.id);
                          trackEvent("demo_interaction", {
                            tab: "workflow",
                            node: node.id,
                          });
                        }}
                        className={cn(
                          "relative flex flex-col items-start rounded-xl border p-4 text-left transition-all cursor-pointer",
                          active
                            ? "border-brand-orange bg-bg-surface shadow-[0_0_20px_rgba(255,106,0,0.16)]"
                            : "border-border bg-bg-surface/45 hover:border-brand-orange/40"
                        )}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span
                            className={cn(
                              "flex h-8 w-8 items-center justify-center rounded-lg border",
                              active
                                ? "border-brand-orange/50 bg-bg-deep text-brand-orange"
                                : "border-border bg-bg-deep text-text-secondary"
                            )}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="text-[11px] font-mono text-text-muted">
                            0{index + 1}
                          </span>
                        </div>
                        <p className="mt-3 font-heading text-sm font-bold text-text-primary">
                          {node.title}
                        </p>
                        <p className="mt-0.5 text-xs text-text-muted">
                          {node.tool}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Node Inspector */}
                <div className="mt-5 rounded-xl border border-border bg-bg-surface/90 p-5">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-orange-light">
                        Selected Step · {selectedNode.tool}
                      </span>
                      <h3 className="mt-1 font-heading text-lg font-bold text-text-primary">
                        {selectedNode.title}
                      </h3>
                    </div>
                    <code className="rounded-lg border border-border bg-bg-deep px-3 py-1.5 text-xs text-text-secondary">
                      {selectedNode.payload}
                    </code>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {selectedNode.detail}
                  </p>
                </div>
              </div>
            </TabsContent>

            {/* Bottom Disclaimer + CTA */}
            <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-border pt-5 sm:flex-row sm:items-center">
              <p className="text-xs text-text-muted">
                Demonstration with sample data. Real systems are built around
                your scripts, CRM, and calendar rules.
              </p>
              <Button asChild size="md" className="group shrink-0">
                <Link
                  href="/free-automation-audit"
                  onClick={() =>
                    trackEvent("cta_click", {
                      location: "demo_section",
                      target: "/free-automation-audit",
                    })
                  }
                >
                  Book a live demo built for your business
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
