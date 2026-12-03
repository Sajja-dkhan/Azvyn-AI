import type { FaqItem } from "@/data/faqs";

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceWorkflowStep {
  title: string;
  detail: string;
  tool: string;
}

export interface ServiceOutcome {
  label: string;
  range: string;
  note: string;
}

export interface ServiceData {
  slug: string;
  shortTitle: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroBadge: string;
  h1: string;
  heroSummary: string;
  cardOutcome: string;
  cardBullets: string[];
  iconName: "PhoneCall" | "MessageSquareCode" | "Layers" | "Workflow" | "TrendingUp";
  leadWithAudioDemo?: boolean;
  problems: { title: string; detail: string }[];
  deliverables: ServiceDeliverable[];
  workflowSteps: ServiceWorkflowStep[];
  outcomes: ServiceOutcome[];
  industryUseCases: { industry: string; useCase: string; href: string }[];
  toolsUsed: { name: string; role: string }[];
  featuredProjectSlug: string;
  timeline: string;
  relatedServiceSlugs: [string, string];
  primaryIndustryLink: { label: string; href: string };
  faqs: FaqItem[];
  platformComparison?: {
    platform: string;
    bestFor: string;
    tradeoff: string;
  }[];
  guardrailsNote?: string;
}

export const servicesData: ServiceData[] = [
  {
    slug: "ai-voice-agents",
    shortTitle: "AI Voice Agents",
    title: "AI Voice Agents & AI Receptionists",
    metaTitle: "AI Voice Agents & Receptionists for Business",
    metaDescription:
      "Answer every inbound call 24/7, qualify leads naturally, and book appointments directly into your calendar with Azvyn AI voice agents.",
    heroBadge: "24/7 AI Receptionists",
    h1: "Never miss an inbound call or booked appointment again.",
    heroSummary:
      "Custom AI voice agents that answer in under two rings, qualify callers naturally, book directly into your calendar, and route urgent issues to your team.",
    cardOutcome:
      "Answer every call 24/7, qualify prospects, and book directly onto your calendar.",
    cardBullets: [
      "After-hours & overflow call coverage",
      "Direct calendar booking & SMS confirmation",
      "Warm human handoff for urgent calls",
    ],
    iconName: "PhoneCall",
    leadWithAudioDemo: true,
    problems: [
      {
        title: "Missed calls go straight to competitors",
        detail:
          "Callers who hit voicemail rarely leave a message—they simply call the next business on Google.",
      },
      {
        title: "Front-desk staff get buried during peak hours",
        detail:
          "Repeated questions about pricing, hours, and availability pull your team away from paying customers in front of them.",
      },
      {
        title: "Slow callback loops kill high-intent leads",
        detail:
          "Returning a missed call two hours later cuts qualification and booking rates sharply.",
      },
    ],
    deliverables: [
      {
        title: "24/7 Inbound Call Answering",
        description:
          "Natural-sounding voice receptionist configured around your tone, greetings, and business hours.",
      },
      {
        title: "Lead Qualification & Intake",
        description:
          "Structured questions to capture service type, urgency, location, and budget before booking.",
      },
      {
        title: "Live Calendar Scheduling",
        description:
          "Real-time availability checks and instant booking into Google Calendar, Cal.com, or GoHighLevel.",
      },
      {
        title: "CRM Sync & Call Summaries",
        description:
          "Every call transcript, recording link, and extracted field logged automatically to your CRM.",
      },
      {
        title: "SMS & WhatsApp Follow-Up",
        description:
          "Automatic confirmation and intake links sent immediately after the call ends.",
      },
      {
        title: "Human Transfer & Fallback Rules",
        description:
          "Warm escalation to a live staff member when callers request a human or trigger emergency criteria.",
      },
    ],
    workflowSteps: [
      {
        title: "Inbound Call Picked Up",
        detail: "Twilio routes the call to the AI voice agent in under 2 seconds.",
        tool: "Twilio",
      },
      {
        title: "Intent & Qualification",
        detail: "Agent answers FAQs from your verified knowledge base and collects caller details.",
        tool: "Voice AI",
      },
      {
        title: "Slot Checked & Booked",
        detail: "n8n queries calendar availability and locks in the confirmed time slot.",
        tool: "n8n + Calendar",
      },
      {
        title: "CRM & SMS Triggered",
        detail: "Call summary logged in CRM and caller receives instant SMS confirmation.",
        tool: "GoHighLevel",
      },
    ],
    outcomes: [
      {
        label: "Inbound Answer Rate (Target)",
        range: "98–100% of calls",
        note: "Target range for 24/7 coverage including after-hours and overflow.",
      },
      {
        label: "Pickup Speed (Target)",
        range: "Under 2 seconds",
        note: "Typical telephony ring-to-answer latency.",
      },
      {
        label: "Front-Desk Admin Saved (Typical)",
        range: "8–15 hrs / week",
        note: "Depends on call volume and repetitive FAQ share.",
      },
    ],
    industryUseCases: [
      {
        industry: "Dental & Medical Clinics",
        useCase:
          "Answer after-hours patient calls, handle insurance FAQs, and book hygiene or consultation slots.",
        href: "/free-automation-audit?industry=dental-clinics",
      },
      {
        industry: "Home Services",
        useCase:
          "Capture emergency dispatch requests while technicians are on jobs and send instant booking links.",
        href: "/free-automation-audit?industry=home-services",
      },
      {
        industry: "Real Estate Teams",
        useCase:
          "Qualify inbound buyer/seller inquiries from signage or portals and schedule property viewings.",
        href: "/free-automation-audit?industry=real-estate",
      },
    ],
    toolsUsed: [
      { name: "Twilio", role: "SIP trunking, local numbers & call routing" },
      { name: "OpenAI / Voice Stack", role: "Low-latency speech recognition & natural voice synthesis" },
      { name: "n8n", role: "Calendar lookup, CRM webhooks & fallback logic" },
      { name: "GoHighLevel / Cal.com", role: "Appointment booking & pipeline updates" },
    ],
    featuredProjectSlug: "dental-clinic-ai-receptionist",
    timeline: "Typical launch: 2–3 weeks from audit to live call handling.",
    relatedServiceSlugs: ["ai-agents-chatbots", "gohighlevel-automation"],
    primaryIndustryLink: {
      label: "Dental & Clinics Automation",
      href: "/industries/dental-clinics",
    },
    faqs: [
      {
        question: "Will callers know they are speaking with an AI, and will it sound robotic?",
        answer:
          "We tune pacing, filler handling, and pronunciation so conversations feel natural and responsive, while configuring transparent disclosures where appropriate. Listen to our sample call above to hear how it sounds in practice.",
      },
      {
        question: "What happens if a caller asks something unexpected or wants a human?",
        answer:
          "The agent sticks strictly to your verified knowledge base for facts and pricing. If a caller asks for a team member or raises an out-of-scope issue, the system triggers a warm transfer or sends an instant priority alert.",
      },
      {
        question: "Can it work with our existing business phone number?",
        answer:
          "Yes. We can configure conditional forwarding (such as after-hours or unanswered rings) or route your main line cleanly without disrupting your current setup.",
      },
      {
        question: "How do you prevent double-bookings?",
        answer:
          "The agent checks live calendar availability via API right before confirming a slot, respecting buffers, working hours, and staff assignments.",
      },
    ],
  },
  {
    slug: "ai-agents-chatbots",
    shortTitle: "AI Agents & Chatbots",
    title: "AI Agents & Chatbots (Web, WhatsApp & Instagram)",
    metaTitle: "AI Chatbots & WhatsApp Agents for Business",
    metaDescription:
      "Deploy knowledge-base-trained AI chat agents across your website, WhatsApp, and Instagram to qualify leads, answer questions, and book calls.",
    heroBadge: "Omnichannel Conversational AI",
    h1: "Convert website, WhatsApp, and DM visitors into booked calls automatically.",
    heroSummary:
      "Trained exclusively on your services, pricing rules, and FAQs—with strict guardrails and seamless escalation when a human should step in.",
    cardOutcome:
      "Engage website, WhatsApp, and Instagram inquiries instantly with guardrailed AI.",
    cardBullets: [
      "Trained on your docs, FAQs & policies",
      "WhatsApp Business, web widget & IG DMs",
      "Strict guardrails & live human escalation",
    ],
    iconName: "MessageSquareCode",
    guardrailsNote:
      "Every Azvyn AI agent operates with explicit boundary rules: it only cites approved business information, refuses to invent prices or availability, and escalates sensitive or complex threads directly to your team.",
    problems: [
      {
        title: "Visitors leave your site without ever filling a form",
        detail:
          "Prospects with one quick question bounce when they cannot get a clear answer in seconds.",
      },
      {
        title: "WhatsApp and Instagram DMs pile up unanswered",
        detail:
          "Social and messaging channels are where buyers reach out first—yet replies often wait until the next day.",
      },
      {
        title: "Generic chatbots frustrate buyers with rigid menus",
        detail:
          "Old button-tree bots fail the moment someone asks a real question in plain language.",
      },
    ],
    deliverables: [
      {
        title: "Knowledge-Base Trained Agent",
        description:
          "Indexed on your service pages, SOPs, FAQs, and intake criteria so responses stay accurate.",
      },
      {
        title: "WhatsApp Business & IG DM Integration",
        description:
          "Official API integration so prospects get instant replies on the channels they already use.",
      },
      {
        title: "In-Chat Qualification & Booking",
        description:
          "Collects key qualifying fields naturally and drops a direct booking link or books in-thread.",
      },
      {
        title: "Guardrails & Confidence Escalation",
        description:
          "Clear rules on what the agent never guesses, plus one-click Slack/WhatsApp/CRM handoff.",
      },
      {
        title: "Internal Team Support Copilot",
        description:
          "Optional Slack or internal chat agent to help staff look up SOPs and client notes fast.",
      },
    ],
    workflowSteps: [
      {
        title: "Message Received",
        detail: "Prospect messages via website widget, WhatsApp Business, or Instagram DM.",
        tool: "WhatsApp / Web",
      },
      {
        title: "Knowledge Lookup & Guardrails",
        detail: "Agent retrieves verified answers and checks confidence + policy constraints.",
        tool: "OpenAI + Vector KB",
      },
      {
        title: "Qualify or Escalate",
        detail: "Gathers 2–3 qualifying answers or hands off complex questions to staff.",
        tool: "n8n Router",
      },
      {
        title: "CRM Sync & Booking",
        detail: "Conversation transcript and qualified lead stage written straight to CRM.",
        tool: "GoHighLevel / CRM",
      },
    ],
    outcomes: [
      {
        label: "First-Response Time (Target)",
        range: "Under 5 seconds",
        note: "Across website chat, WhatsApp Business, and connected DMs.",
      },
      {
        label: "Repetitive FAQ Deflection (Typical)",
        range: "50–75% of routine inquiries",
        note: "Target range for standard hours, pricing, and booking questions.",
      },
      {
        label: "Lead Capture Rate (Typical)",
        range: "2x–3x vs. static forms",
        note: "Illustrative target when replacing friction-heavy contact forms.",
      },
    ],
    industryUseCases: [
      {
        industry: "E-commerce & Retail",
        useCase:
          "Instant WhatsApp order updates, sizing/product answers, and returns triage.",
        href: "/free-automation-audit?industry=ecommerce",
      },
      {
        industry: "Coaches & Consultants",
        useCase:
          "Qualify Instagram and web inquiries, share program fit, and book discovery calls.",
        href: "/free-automation-audit?industry=coaches",
      },
      {
        industry: "Real Estate",
        useCase:
          "Answer listing questions on WhatsApp 24/7 and capture buyer criteria before viewings.",
        href: "/free-automation-audit?industry=real-estate",
      },
    ],
    toolsUsed: [
      { name: "WhatsApp Business API", role: "Verified business messaging & template notifications" },
      { name: "OpenAI", role: "Conversational reasoning & structured field extraction" },
      { name: "n8n / Make", role: "Webhook orchestration, KB retrieval & escalation alerts" },
      { name: "GoHighLevel / HubSpot", role: "Unified inbox & contact pipeline sync" },
    ],
    featuredProjectSlug: "azvyn-lead-system",
    timeline: "Typical launch: 2–3 weeks including guardrail testing and knowledge indexing.",
    relatedServiceSlugs: ["ai-voice-agents", "lead-generation-automation"],
    primaryIndustryLink: {
      label: "Real Estate Automation",
      href: "/industries/real-estate",
    },
    faqs: [
      {
        question: "How do you stop the chatbot from making up pricing or promises?",
        answer:
          "We enforce strict system prompts, retrieval-grounded answers, and explicit refusal rules. If information isn't in your approved knowledge base, the agent acknowledges it and routes the question to your team.",
      },
      {
        question: "Can a human take over a WhatsApp or web conversation anytime?",
        answer:
          "Yes. Whenever a human replies inside your CRM or Slack/inbox, the AI automatically pauses for that thread so you never talk over each other.",
      },
      {
        question: "Does WhatsApp Business automation comply with Meta policies?",
        answer:
          "Yes. We configure everything through the official WhatsApp Business Cloud API with approved templates for outbound follow-ups.",
      },
      {
        question: "Can it support multiple languages?",
        answer:
          "Yes. The agent can detect the user's language automatically and respond in English, Arabic, Spanish, or other supported languages based on your market.",
      },
    ],
  },
  {
    slug: "gohighlevel-automation",
    shortTitle: "GoHighLevel Automation",
    title: "GoHighLevel CRM Setup & Automation",
    metaTitle: "GoHighLevel CRM Setup & Automation Agency",
    metaDescription:
      "Turn GoHighLevel into a working revenue system: custom pipelines, missed-call text-back, calendar routing, review requests, and reporting.",
    heroBadge: "CRM Architecture",
    h1: "A working GoHighLevel CRM—not an empty dashboard your team ignores.",
    heroSummary:
      "We configure clean pipelines, automated missed-call text-back, calendar reminders, review workflows, and reporting dashboards built around how you sell.",
    cardOutcome:
      "Replace scattered spreadsheets with a clean CRM pipeline that follows up automatically.",
    cardBullets: [
      "Custom pipelines, forms & calendar routing",
      "Missed-call text-back & no-show reminders",
      "Review requests & database reactivation",
    ],
    iconName: "Layers",
    problems: [
      {
        title: "Paying for GoHighLevel while still using spreadsheets",
        detail:
          "Most businesses get handed an empty sub-account with dozens of tabs and zero tailored workflows.",
      },
      {
        title: "Leads slip between pipeline stages unnoticed",
        detail:
          "Without automated task triggers and follow-up timers, hot inquiries stall in 'New Lead' for days.",
      },
      {
        title: "High appointment no-show rates",
        detail:
          "Booked prospects forget appointments when SMS, WhatsApp, and email reminders aren't sequenced reliably.",
      },
    ],
    deliverables: [
      {
        title: "Custom Sales & Service Pipelines",
        description:
          "Stages, custom fields, tags, and opportunity rules tailored cleanly to your real sales motion.",
      },
      {
        title: "Missed-Call Text-Back Workflow",
        description:
          "Instant SMS or WhatsApp reply within seconds whenever a call goes unanswered.",
      },
      {
        title: "Calendar & Reminder Sequences",
        description:
          "Booking pages with round-robin routing, 24h/2h reminders, and one-click reschedule links.",
      },
      {
        title: "Google Review Request Engine",
        description:
          "Automated post-service review prompts routed smartly after completed jobs or visits.",
      },
      {
        title: "Lead Reactivation Campaigns",
        description:
          "Structured SMS/email outreach to revive older unbooked leads sitting idle in your database.",
      },
      {
        title: "Executive Pipeline Reporting",
        description:
          "Clear dashboard showing lead sources, speed-to-lead, show rates, and stage conversion.",
      },
    ],
    workflowSteps: [
      {
        title: "Lead Enters Pipeline",
        detail: "Forms, ads, calls, or WhatsApp messages create a clean deduplicated contact.",
        tool: "GHL Forms / Ads",
      },
      {
        title: "Instant Response & Tagging",
        detail: "Auto-reply fires within seconds and assigns source + intent tags.",
        tool: "GHL Workflows",
      },
      {
        title: "Calendar & Reminder Loop",
        detail: "Confirmed bookings trigger multi-step SMS/email reminders and no-show recovery.",
        tool: "GHL Calendars",
      },
      {
        title: "Post-Visit Review & Reactivation",
        detail: "Completed stages send review requests or enter long-term nurture.",
        tool: "GHL + n8n",
      },
    ],
    outcomes: [
      {
        label: "Missed-Call Follow-Up (Target)",
        range: "Under 15 seconds",
        note: "Automated SMS/WhatsApp text-back on missed inbound calls.",
      },
      {
        label: "Appointment No-Show Reduction (Typical)",
        range: "30–50% fewer no-shows",
        note: "Typical target when multi-channel reminders & confirmations are active.",
      },
      {
        label: "Manual CRM Data Entry (Target)",
        range: "70–90% reduction",
        note: "Forms, calls, and calendar events auto-update opportunity stages.",
      },
    ],
    industryUseCases: [
      {
        industry: "Home Services",
        useCase:
          "Missed-call text-back while on jobs, estimate follow-up, and automated Google review requests.",
        href: "/free-automation-audit?industry=home-services",
      },
      {
        industry: "Dental & Clinics",
        useCase:
          "New patient intake pipelines, recall campaigns, and multi-step appointment reminders.",
        href: "/free-automation-audit?industry=dental-clinics",
      },
      {
        industry: "Marketing Agencies",
        useCase:
          "Standardized sub-account snapshots with clean lead tracking and client reporting.",
        href: "/free-automation-audit?industry=agencies",
      },
    ],
    toolsUsed: [
      { name: "GoHighLevel", role: "Pipelines, calendars, unified inbox & workflow engine" },
      { name: "Twilio / LC Phone", role: "Compliant A2P SMS & voice routing" },
      { name: "n8n / Webhooks", role: "External billing, Notion, or PM tool synchronization" },
      { name: "Google Business Profile", role: "Automated review link & tracking" },
    ],
    featuredProjectSlug: "ghl-home-services-pipeline",
    timeline: "Typical launch: 2–3 weeks for full pipeline, workflows, and team training.",
    relatedServiceSlugs: ["lead-generation-automation", "workflow-automation"],
    primaryIndustryLink: {
      label: "Home Services Automation",
      href: "/industries/home-services",
    },
    faqs: [
      {
        question: "Do we need an existing GoHighLevel account, or can you help us set it up?",
        answer:
          "Either works. If you already have an account, we audit and rebuild it cleanly. If you're starting fresh, we help you set up your own account so you retain full ownership.",
      },
      {
        question: "Can you clean up a messy GoHighLevel account built by someone else?",
        answer:
          "Yes—cleaning up broken triggers, duplicate contacts, and unused workflows is one of our most common requests.",
      },
      {
        question: "Can GoHighLevel connect to our existing accounting or project management tools?",
        answer:
          "Yes. Where native GHL integrations stop, we bridge the gap using n8n or Make webhooks to sync with Xero, QuickBooks, ClickUp, Asana, or custom APIs.",
      },
      {
        question: "Do you handle A2P 10DLC SMS registration guidance?",
        answer:
          "Yes, we guide you through compliant SMS registration and opt-in language so your messages actually deliver.",
      },
    ],
  },
  {
    slug: "workflow-automation",
    shortTitle: "Workflow Automation",
    title: "Workflow Automation (n8n, Make, Zapier & APIs)",
    metaTitle: "n8n, Make & API Workflow Automation Agency",
    metaDescription:
      "Connect your CRM, inbox, billing, and operations tools with reliable n8n, Make, Zapier, and custom API workflows built with error handling.",
    heroBadge: "Connected Operations",
    h1: "Connect your tools and eliminate copy-paste work across your team.",
    heroSummary:
      "We design resilient n8n, Make, Zapier, and custom API workflows with proper error handling, retries, and clear documentation—so operations run silently in the background.",
    cardOutcome:
      "Connect disconnected apps and eliminate manual data entry with reliable workflows.",
    cardBullets: [
      "n8n, Make, Zapier & custom REST APIs",
      "Built-in error alerts, retries & logging",
      "Self-hosted or cloud—100% client-owned",
    ],
    iconName: "Workflow",
    platformComparison: [
      {
        platform: "n8n",
        bestFor: "Complex logic, AI agents, high-volume tasks, or self-hosted data control.",
        tradeoff: "Slightly more technical setup, but dramatically lower running costs at scale.",
      },
      {
        platform: "Make (Integromat)",
        bestFor: "Visual multi-step SaaS automations with rich native app modules.",
        tradeoff: "Operation-based pricing can climb on high-frequency polling flows.",
      },
      {
        platform: "Zapier",
        bestFor: "Fast 2-to-4 step bridges between mainstream business apps.",
        tradeoff: "Costlier for branching logic, loops, and heavy AI payloads.",
      },
    ],
    problems: [
      {
        title: "Your team spends hours copying data between apps",
        detail:
          "Moving rows from forms to CRMs, creating folders, sending invoices, and updating Slack manually burns focus.",
      },
      {
        title: "Fragile Zaps fail silently without anyone noticing",
        detail:
          "One expired token or unexpected field format breaks an entire onboarding chain until a customer complains.",
      },
      {
        title: "SaaS automation bills are spiraling out of control",
        detail:
          "Poorly structured triggers and polling loops waste thousands of paid tasks every month.",
      },
    ],
    deliverables: [
      {
        title: "Process Mapping & Architecture",
        description:
          "Clean blueprint showing every trigger, transformation, branch, and API endpoint before we build.",
      },
      {
        title: "n8n, Make, or Custom API Flows",
        description:
          "Production workflows built on the platform that fits your security, budget, and team comfort.",
      },
      {
        title: "Error Handling & Retry Logic",
        description:
          "Dead-letter logging and instant Slack/email alerts if an external API ever goes down.",
      },
      {
        title: "Client Onboarding & Billing Sync",
        description:
          "Automated contract-to-project creation, folder provisioning, welcome emails, and invoice triggers.",
      },
      {
        title: "AI Document & Inbox Triage",
        description:
          "Extract structured fields from PDFs, emails, and forms directly into your database or ERP.",
      },
      {
        title: "Full SOPs & Ownership Handover",
        description:
          "Annotated workflow diagrams and Loom walkthroughs so your team understands every node.",
      },
    ],
    workflowSteps: [
      {
        title: "Webhook or Event Trigger",
        detail: "Form submitted, invoice paid, email received, or CRM stage updated.",
        tool: "Webhooks / APIs",
      },
      {
        title: "Validate & Enrich",
        detail: "Deduplicate records, normalize phone/email formats, and enrich context via AI.",
        tool: "n8n / OpenAI",
      },
      {
        title: "Execute Multi-App Actions",
        detail: "Provision workspace, update CRM, generate docs, and notify the owner.",
        tool: "Workspace + PM",
      },
      {
        title: "Monitor & Log",
        detail: "Execution outcome recorded with automatic alert routing on any exception.",
        tool: "Error Handler",
      },
    ],
    outcomes: [
      {
        label: "Admin Hours Reclaimed (Typical)",
        range: "10–25 hrs / week",
        note: "Typical range across teams automating onboarding, reporting, and data sync.",
      },
      {
        label: "Data Sync Accuracy (Target)",
        range: "99%+ consistent records",
        note: "Eliminates manual typos and missed handoff steps.",
      },
      {
        label: "Task Cost Savings (Typical)",
        range: "40–70% lower run cost",
        note: "When migrating bloated Zapier flows to structured n8n or webhook triggers.",
      },
    ],
    industryUseCases: [
      {
        industry: "Marketing Agencies",
        useCase:
          "Automate client onboarding (ClickUp/Asana + Drive + Slack + billing) in 60 seconds after payment.",
        href: "/free-automation-audit?industry=agencies",
      },
      {
        industry: "Coaches & Consultants",
        useCase:
          "Sync Stripe/checkout payments to portal access, onboarding forms, and calendar links.",
        href: "/free-automation-audit?industry=coaches",
      },
      {
        industry: "Real Estate",
        useCase:
          "Route portal leads, enrich contact data, create deal folders, and notify agents instantly.",
        href: "/free-automation-audit?industry=real-estate",
      },
    ],
    toolsUsed: [
      { name: "n8n", role: "Self-hosted or cloud orchestration & AI agent nodes" },
      { name: "Make & Zapier", role: "Visual SaaS integrations & legacy Zap optimization" },
      { name: "Google Workspace", role: "Gmail, Drive, Sheets & Calendar automation" },
      { name: "Custom REST / GraphQL", role: "Direct API bridges where no native connector exists" },
    ],
    featuredProjectSlug: "azvyn-lead-system",
    timeline: "Typical launch: 1–3 weeks depending on number of integrations.",
    relatedServiceSlugs: ["lead-generation-automation", "gohighlevel-automation"],
    primaryIndustryLink: {
      label: "Real Estate Automation",
      href: "/industries/real-estate",
    },
    faqs: [
      {
        question: "How do we choose between n8n, Make, and Zapier?",
        answer:
          "We recommend the right tool during your audit based on volume, security needs, and budget. Typically n8n wins for AI workflows and scale, Make for visual mid-volume flows, and Zapier when you already have simple existing Zaps.",
      },
      {
        question: "Can you host n8n on our own server for data privacy?",
        answer:
          "Yes. We can deploy self-hosted n8n on your cloud VPS with HTTPS, backups, and access controls so data stays inside your environment.",
      },
      {
        question: "What happens if one of our SaaS tools changes its API?",
        answer:
          "Every critical workflow includes an error-notification path so you know immediately if an auth token expires or an API rejects a payload—never silent failures.",
      },
      {
        question: "Can you migrate our expensive Zapier workflows to n8n?",
        answer:
          "Yes, auditing and migrating high-cost Zapier setups to n8n or Make is a common quick-win engagement.",
      },
    ],
  },
  {
    slug: "lead-generation-automation",
    shortTitle: "Lead Gen & Follow-Up",
    title: "Lead Generation & Sales Follow-Up Automation",
    metaTitle: "Lead Generation & Sales Follow-Up Automation",
    metaDescription:
      "Respond to every inbound lead in under 30 seconds, enrich and score prospects automatically, and run persistent multi-channel follow-up.",
    heroBadge: "Speed-to-Lead & Nurture",
    h1: "Respond to every lead in seconds and follow up until they book.",
    heroSummary:
      "Capture leads from ads, forms, and portals; enrich and score fit automatically; and launch instant WhatsApp, SMS, and email sequences that book qualified calls.",
    cardOutcome:
      "Turn cold form fills into booked appointments with instant enrichment and follow-up.",
    cardBullets: [
      "Sub-30-second speed-to-lead response",
      "Automated enrichment & AI lead scoring",
      "Multi-channel email, SMS & WhatsApp nurture",
    ],
    iconName: "TrendingUp",
    problems: [
      {
        title: "Paying for ads while leads wait hours for a reply",
        detail:
          "Interest drops fast—waiting even 30 minutes to follow up with a web form lead dramatically lowers contact rates.",
      },
      {
        title: "Sales reps spend time chasing low-fit inquiries",
        detail:
          "Without automated enrichment and scoring, your best closer treats tire-kickers and high-value buyers identically.",
      },
      {
        title: "Follow-up stops after one or two attempts",
        detail:
          "Most prospects book on touch 4 to 7, yet busy teams rarely follow up consistently past day two.",
      },
    ],
    deliverables: [
      {
        title: "Unified Lead Capture Router",
        description:
          "Connects Meta/Google Lead Ads, website forms, and referral portals into one clean pipeline.",
      },
      {
        title: "Automated Enrichment & AI Scoring",
        description:
          "Appends company context, filters spam, and scores fit before notifying your sales team.",
      },
      {
        title: "Instant Multi-Channel First Touch",
        description:
          "Tailored email + SMS/WhatsApp message triggered within seconds of submission.",
      },
      {
        title: "14-to-30 Day Persistent Nurture",
        description:
          "Value-led follow-up sequences that automatically stop the instant a prospect replies or books.",
      },
      {
        title: "Warm Handoff & Context Brief",
        description:
          "Slack or CRM notification giving your salesperson a one-glance summary before calling.",
      },
    ],
    workflowSteps: [
      {
        title: "Lead Captured",
        detail: "Ad form, website audit form, or inbound inquiry hits webhook immediately.",
        tool: "Forms / Lead Ads",
      },
      {
        title: "Enrich & Score Fit",
        detail: "AI evaluates bottleneck, company size, and intent to assign priority.",
        tool: "n8n + OpenAI",
      },
      {
        title: "Instant Outreach",
        detail: "Personalized confirmation sent via email and WhatsApp/SMS within seconds.",
        tool: "GHL / WhatsApp",
      },
      {
        title: "Book or Nurture",
        detail: "Calendar booking cancels nurture automatically; unbooked leads enter smart follow-up.",
        tool: "Calendar + CRM",
      },
    ],
    outcomes: [
      {
        label: "Speed-to-Lead (Target)",
        range: "Under 15 seconds",
        note: "From form submission to first personalized email/WhatsApp touch.",
      },
      {
        label: "Follow-Up Consistency (Target)",
        range: "100% of qualified leads",
        note: "Zero leads forgotten in an inbox or spreadsheet.",
      },
      {
        label: "Lead-to-Booked-Call Lift (Typical)",
        range: "20–45% target improvement",
        note: "Typical range when moving from manual next-day replies to instant nurture.",
      },
    ],
    industryUseCases: [
      {
        industry: "Real Estate",
        useCase:
          "Instant portal lead response, budget/timeline qualification, and automated viewing invites.",
        href: "/free-automation-audit?industry=real-estate",
      },
      {
        industry: "Home Services",
        useCase:
          "Quote request follow-up sequences that convert pending estimates into scheduled jobs.",
        href: "/free-automation-audit?industry=home-services",
      },
      {
        industry: "Coaches & Consultants",
        useCase:
          "Application scoring, instant booking links for high-fit applicants, and pre-call prep.",
        href: "/free-automation-audit?industry=coaches",
      },
    ],
    toolsUsed: [
      { name: "n8n / Make", role: "Lead routing, enrichment, deduplication & scoring" },
      { name: "GoHighLevel", role: "Pipeline tracking & SMS/email follow-up sequences" },
      { name: "WhatsApp Business", role: "High-open-rate instant lead check-ins" },
      { name: "OpenAI", role: "Context-aware personalization & reply classification" },
    ],
    featuredProjectSlug: "azvyn-lead-system",
    timeline: "Typical launch: 2 weeks for capture, scoring, and multi-channel follow-up.",
    relatedServiceSlugs: ["gohighlevel-automation", "ai-agents-chatbots"],
    primaryIndustryLink: {
      label: "Real Estate Automation",
      href: "/industries/real-estate",
    },
    faqs: [
      {
        question: "Will automated follow-ups feel spammy to high-ticket buyers?",
        answer:
          "No—when written well. We craft concise, plain-text-style messages referencing what the prospect actually submitted, and sequences halt the moment they reply or book.",
      },
      {
        question: "Can this work with Meta Lead Ads and Google Lead Forms?",
        answer:
          "Yes. We connect ad lead forms directly via webhook so prospects hear from you within seconds instead of sitting in a CSV export.",
      },
      {
        question: "How does AI lead scoring work?",
        answer:
          "We define clear criteria with you (industry, team size, bottleneck, urgency) and score each inbound submission so high-intent leads get priority notifications.",
      },
      {
        question: "Can we integrate our own calendar like Calendly or Cal.com?",
        answer:
          "Yes. Booking confirmations from Calendly, Cal.com, or GoHighLevel feed directly back into the workflow to update pipeline stages and pause nurture.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return servicesData.find((s) => s.slug === slug);
}
