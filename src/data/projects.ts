export type ProjectLabel = "Internal build" | "Demo build" | "Client project";
export type ResultClassification = "Measured" | "Tested" | "Projected";

export interface WorkflowNodeDetail {
  id: string;
  label: string;
  tool: string;
  summary: string;
}

export interface ProjectData {
  slug: string;
  title: string;
  label: ProjectLabel;
  isDemo: boolean;
  serviceSlug: string;
  serviceTag: string;
  industry: string;
  outcomeLine: string;
  overview: string;
  problem: string;
  solution: string;
  tools: { name: string; role: string }[];
  workflowNodes: WorkflowNodeDetail[];
  walkthroughSteps: { step: string; detail: string }[];
  results: {
    metric: string;
    value: string;
    classification: ResultClassification;
    note: string;
  }[];
  whatWeWouldDoNext: string[];
  demoType: "workflow" | "voice" | "pipeline";
}

export const projectsData: ProjectData[] = [
  {
    slug: "azvyn-lead-system",
    title: "Azvyn AI Inbound Lead & Audit System",
    label: "Internal build",
    isDemo: false,
    serviceSlug: "lead-generation-automation",
    serviceTag: "Lead Gen & Workflow Automation",
    industry: "B2B Agency Operations",
    outcomeLine:
      "Form submissions qualify, log to CRM, and trigger confirmation messages in seconds.",
    overview:
      "The exact production lead system running behind Azvyn AI's own website. Every audit request is validated, enriched, scored, logged to CRM, and confirmed automatically without manual copy-paste.",
    problem:
      "Early-stage service businesses often lose warm inquiries when form notifications sit in an email inbox overnight, leaving prospects waiting hours for a calendar link or confirmation.",
    solution:
      "We built a webhook-driven n8n pipeline connected to our Next.js audit form and GoHighLevel CRM. Partial Step 1 captures and full Step 2 qualifications are routed with UTM attribution, AI-summarized bottlenecks, and immediate confirmation + reminder loops.",
    tools: [
      { name: "Next.js API", role: "Zod-validated form ingestion & honeypot protection" },
      { name: "n8n", role: "Orchestration, enrichment, deduplication & error alerts" },
      { name: "OpenAI", role: "Structured bottleneck summary & pre-call prep brief" },
      { name: "GoHighLevel", role: "Pipeline stage creation & calendar reminder sequence" },
      { name: "WhatsApp / Email", role: "Instant confirmation & 24h/1h call reminders" },
    ],
    workflowNodes: [
      {
        id: "ingest",
        label: "1. Audit Form Webhook",
        tool: "Next.js + Zod",
        summary: "Validates inputs, strips spam via honeypot/rate-limit, and attaches UTM parameters.",
      },
      {
        id: "enrich",
        label: "2. AI Brief & Scoring",
        tool: "n8n + OpenAI",
        summary: "Summarizes stated bottleneck, current stack, and assigns a fit score.",
      },
      {
        id: "crm",
        label: "3. CRM Opportunity Sync",
        tool: "GoHighLevel",
        summary: "Upserts contact, creates 'Audit Requested' card, and logs pre-call notes.",
      },
      {
        id: "notify",
        label: "4. Instant Confirmation",
        tool: "Email + WhatsApp",
        summary: "Sends prospect confirmation and alerts founder via Slack/WhatsApp.",
      },
    ],
    walkthroughSteps: [
      {
        step: "Step 1 — Zero-Friction Capture",
        detail:
          "Submitting Step 1 (name + email) validates cleanly so high-intent visitors are never blocked by long forms upfront.",
      },
      {
        step: "Step 2 — Qualification & Context",
        detail:
          "Step 2 captures company, industry, tools, bottleneck, and timeline, feeding an immediate n8n webhook.",
      },
      {
        step: "Step 3 — Pre-Call Prep Brief",
        detail:
          "An AI step converts raw form answers into a crisp 4-bullet prep note attached to the CRM opportunity.",
      },
      {
        step: "Step 4 — Calendar & Reminders",
        detail:
          "Once the prospect books on the embedded calendar, nurture stops and automated reminders fire before the call.",
      },
    ],
    results: [
      {
        metric: "Webhook-to-Confirmation Speed",
        value: "Under 5 seconds",
        classification: "Measured",
        note: "Measured across end-to-end test runs from form POST to confirmation dispatch.",
      },
      {
        metric: "Manual Lead Entry Required",
        value: "0 minutes",
        classification: "Measured",
        note: "100% of contact fields, UTMs, and bottleneck notes sync automatically.",
      },
      {
        metric: "Pre-Call Prep Time Saved",
        value: "~10–15 min / call",
        classification: "Projected",
        note: "Estimated time saved per audit call via structured AI summaries.",
      },
    ],
    whatWeWouldDoNext: [
      "Add automated company website scraping during enrichment to pre-identify existing tech stacks.",
      "Introduce a post-audit automated PDF roadmap generator triggered from call notes.",
    ],
    demoType: "workflow",
  },
  {
    slug: "dental-clinic-ai-receptionist",
    title: "Dental Clinic AI Voice Receptionist",
    label: "Demo build",
    isDemo: true,
    serviceSlug: "ai-voice-agents",
    serviceTag: "AI Voice Agents",
    industry: "Dental & Clinics",
    outcomeLine:
      "Handles after-hours patient calls, answers insurance FAQs, and books hygiene slots into calendar.",
    overview:
      "A demonstration build using sample clinic schedules and patient scenarios. Designed to handle missed after-hours calls and peak-hour front-desk overflow while routing emergencies cleanly.",
    problem:
      "Dental clinics routinely miss 20–35% of inbound calls during lunch hours, busy check-ins, and evenings. New patients calling about cleanings or toothaches rarely leave voicemails.",
    solution:
      "We configured a low-latency AI voice receptionist backed by Twilio and n8n. It verifies whether the caller is a new or returning patient, answers approved insurance and hours FAQs, checks live calendar openings, and sends SMS intake confirmations.",
    tools: [
      { name: "Twilio", role: "Inbound call handling & warm transfer routing" },
      { name: "Voice AI Stack", role: "Conversational speech recognition & natural TTS" },
      { name: "n8n", role: "Real-time calendar slot lookup & booking confirmation" },
      { name: "Google Calendar / CRM", role: "Appointment creation & patient intake log" },
      { name: "SMS", role: "Instant booking confirmation & new-patient form link" },
    ],
    workflowNodes: [
      {
        id: "call",
        label: "1. Inbound Clinic Call",
        tool: "Twilio",
        summary: "Answers after-hours or overflow calls within 2 seconds with clinic greeting.",
      },
      {
        id: "triage",
        label: "2. Patient & Urgency Triage",
        tool: "Voice AI",
        summary: "Identifies hygiene, consultation, or urgent pain calls; escalates emergencies.",
      },
      {
        id: "slot",
        label: "3. Calendar Availability Check",
        tool: "n8n + Calendar",
        summary: "Fetches open morning/afternoon slots and confirms caller's chosen time.",
      },
      {
        id: "sms",
        label: "4. SMS Intake Confirmation",
        tool: "Twilio SMS",
        summary: "Sends appointment details plus secure link to new-patient intake form.",
      },
    ],
    walkthroughSteps: [
      {
        step: "Step 1 — Natural Greeting & Intent Detection",
        detail:
          "Caller is greeted with the clinic name and asked whether they are calling to book, reschedule, or ask a quick question.",
      },
      {
        step: "Step 2 — Guardrailed FAQ Handling",
        detail:
          "Answers clinic hours, accepted insurance plans, and parking details strictly from approved clinic data—never giving medical advice.",
      },
      {
        step: "Step 3 — Live Slot Selection",
        detail:
          "Offers two clear open appointment windows and confirms patient name, phone number, and reason for visit.",
      },
      {
        step: "Step 4 — Front-Desk Morning Summary",
        detail:
          "Logs a clean summary and recording link so reception sees every overnight booking when opening the clinic.",
      },
    ],
    results: [
      {
        metric: "Sample Call Scenario Coverage",
        value: "Booking, FAQ & Emergency Triage",
        classification: "Tested",
        note: "Verified across simulated new-patient, reschedule, and urgent-pain test calls.",
      },
      {
        metric: "Call Pickup Latency",
        value: "Under 2 seconds",
        classification: "Tested",
        note: "Observed in demo telephony test environment.",
      },
      {
        metric: "After-Hours Lead Retention (Target)",
        range: "",
        value: "80–95% captured vs. voicemail",
        classification: "Projected",
        note: "Projected capture rate compared with unreturned evening voicemails.",
      } as {
        metric: string;
        value: string;
        classification: ResultClassification;
        note: string;
      },
    ],
    whatWeWouldDoNext: [
      "Connect directly to a clinic's specific Practice Management System (e.g., Open Dental / Dentally) via API where supported.",
      "Add automated 48-hour and 3-hour hygiene reminder calls with one-key confirmation.",
    ],
    demoType: "voice",
  },
  {
    slug: "ghl-home-services-pipeline",
    title: "GHL Pipeline for a Home Services Business",
    label: "Demo build",
    isDemo: true,
    serviceSlug: "gohighlevel-automation",
    serviceTag: "GoHighLevel CRM",
    industry: "Home Services",
    outcomeLine:
      "Missed-call text-back, instant estimate follow-up, and post-job review requests in one CRM.",
    overview:
      "A demonstration build using sample HVAC/plumbing job data. Shows how a field-service company captures missed calls on the job, converts pending quotes, and automates Google reviews.",
    problem:
      "Technicians and owners on job sites cannot answer the phone while working. Missed calls go unreturned, quotes sit without follow-up, and happy customers rarely get asked for a review.",
    solution:
      "We structured a clean 6-stage GoHighLevel pipeline paired with missed-call text-back, estimate follow-up timers, dispatch confirmations, and a post-completion review request loop.",
    tools: [
      { name: "GoHighLevel", role: "6-stage pipeline, unified inbox & workflow automations" },
      { name: "LC Phone / Twilio", role: "Instant missed-call SMS & two-way texting" },
      { name: "GHL Calendars", role: "On-site estimate booking & arrival reminders" },
      { name: "Google Business Profile", role: "Automated post-job review link trigger" },
    ],
    workflowNodes: [
      {
        id: "missed",
        label: "1. Missed-Call Text-Back",
        tool: "GHL + SMS",
        summary: "Fires a friendly SMS within 10 seconds whenever an inbound call is missed.",
      },
      {
        id: "quote",
        label: "2. Estimate Follow-Up",
        tool: "GHL Pipeline",
        summary: "Moves lead to 'Quote Sent' and triggers polite 2-day and 5-day check-ins.",
      },
      {
        id: "dispatch",
        label: "3. Job Confirmed & Reminded",
        tool: "GHL Calendar",
        summary: "Sends technician arrival window reminder the morning of the scheduled visit.",
      },
      {
        id: "review",
        label: "4. Google Review Loop",
        tool: "GHL Reviews",
        summary: "Sends a one-tap Google review link 3 hours after job status hits 'Completed'.",
      },
    ],
    walkthroughSteps: [
      {
        step: "Step 1 — Capture Every Missed Call",
        detail:
          "When a call goes unanswered for 15 seconds, the caller receives an immediate text asking how we can help—keeping the conversation alive.",
      },
      {
        step: "Step 2 — Quote Follow-Up Without Chasing",
        detail:
          "Dragging a card to 'Quote Sent' automatically sends friendly check-ins until the customer books or replies.",
      },
      {
        step: "Step 3 — Reliable Job Reminders",
        detail:
          "Customers confirm their appointment window via SMS reply, cutting wasted technician drive time.",
      },
      {
        step: "Step 4 — Consistent Review Growth",
        detail:
          "Completed jobs trigger a clean feedback check and direct Google review prompt.",
      },
    ],
    results: [
      {
        metric: "Missed-Call SMS Trigger",
        value: "Under 10 seconds",
        classification: "Tested",
        note: "Verified in sandbox GHL workflow using sample service calls.",
      },
      {
        metric: "Quote Follow-Up Coverage",
        value: "100% automated touches",
        classification: "Tested",
        note: "Every sample estimate receives scheduled day-2 and day-5 follow-ups.",
      },
      {
        metric: "Estimate-to-Booked Conversion Lift (Target)",
        value: "15–30% projected lift",
        classification: "Projected",
        note: "Projected range when replacing ad-hoc manual callbacks with consistent follow-up.",
      },
    ],
    whatWeWouldDoNext: [
      "Sync invoice payment events from QuickBooks or Jobber via n8n to auto-close deals.",
      "Add seasonal maintenance reactivation campaigns (e.g., pre-summer AC tune-up reminders).",
    ],
    demoType: "pipeline",
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projectsData.find((p) => p.slug === slug);
}
