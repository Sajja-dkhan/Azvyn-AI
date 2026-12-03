export interface NavServiceItem {
  title: string;
  description: string;
  href: string;
  group: "AI Agents & Voice" | "CRM & Automation" | "Integrations";
  iconName: "PhoneCall" | "MessageSquareCode" | "Layers" | "Workflow" | "TrendingUp";
}

export const navServices: NavServiceItem[] = [
  {
    title: "AI Voice Agents & Receptionists",
    description: "Answer calls 24/7, qualify leads and book appointments directly.",
    href: "/services/ai-voice-agents",
    group: "AI Agents & Voice",
    iconName: "PhoneCall",
  },
  {
    title: "AI Agents & Chatbots",
    description: "Website, WhatsApp and Instagram agents trained on your knowledge base.",
    href: "/services/ai-agents-chatbots",
    group: "AI Agents & Voice",
    iconName: "MessageSquareCode",
  },
  {
    title: "GoHighLevel CRM Automation",
    description: "Full pipelines, missed-call text-back, calendars and follow-up flows.",
    href: "/services/gohighlevel-automation",
    group: "CRM & Automation",
    iconName: "Layers",
  },
  {
    title: "Lead Generation & Sales Follow-up",
    description: "Speed-to-lead capture, enrichment, scoring and multi-touch nurture.",
    href: "/services/lead-generation-automation",
    group: "CRM & Automation",
    iconName: "TrendingUp",
  },
  {
    title: "Workflow Automation & APIs",
    description: "Connect your tools with n8n, Make, Zapier and custom API pipelines.",
    href: "/services/workflow-automation",
    group: "Integrations",
    iconName: "Workflow",
  },
];

export const navResources = [
  {
    title: "Free Automation Audit",
    description: "30-minute diagnostic to map your top 3 automation wins.",
    href: "/free-automation-audit",
  },
  {
    title: "Book a Discovery Call",
    description: "Pick a time directly on our calendar.",
    href: "/book-a-call",
  },
  {
    title: "Contact Us",
    description: "Send a message or reach us directly on WhatsApp.",
    href: "/contact",
  },
];

export const footerLinks = {
  services: [
    { label: "AI Voice Agents", href: "/services/ai-voice-agents" },
    { label: "AI Agents & Chatbots", href: "/services/ai-agents-chatbots" },
    { label: "GoHighLevel Automation", href: "/services/gohighlevel-automation" },
    { label: "Workflow Automation", href: "/services/workflow-automation" },
    { label: "Lead Generation", href: "/services/lead-generation-automation" },
  ],
  industries: [
    { label: "Real Estate", href: "/free-automation-audit?industry=real-estate" },
    { label: "Dental & Clinics", href: "/free-automation-audit?industry=dental-clinics" },
    { label: "Home Services", href: "/free-automation-audit?industry=home-services" },
    { label: "Coaches & Consultants", href: "/free-automation-audit?industry=coaches" },
    { label: "Marketing Agencies", href: "/free-automation-audit?industry=agencies" },
    { label: "All Industries", href: "/services" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Work & Demos", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/privacy#cookies" },
  ],
};
