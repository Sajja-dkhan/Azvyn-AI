export const siteConfig = {
  name: "Azvyn AI",
  tagline: "Intelligent automation. Real business growth.",
  description:
    "Azvyn AI designs and builds AI voice agents, chatbots and CRM workflows that answer instantly, book appointments and run your repetitive work.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://azvyn.ai",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@azvyn.ai",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "15550199999",
  whatsappPrefill:
    process.env.NEXT_PUBLIC_WHATSAPP_PREFILL ||
    "Hi Azvyn AI, I'd like to discuss automating my business workflows.",
  calendarEmbedUrl: process.env.NEXT_PUBLIC_CALENDAR_EMBED_URL || "",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
  flags: {
    showAnnouncement: process.env.NEXT_PUBLIC_SHOW_ANNOUNCEMENT === "true",
    showTestimonials: process.env.NEXT_PUBLIC_SHOW_TESTIMONIALS === "true",
  },
  workingHours: "Mon–Fri, 9:00 AM – 6:00 PM (UTC / EST / GST friendly)",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
  const message = encodeURIComponent(customMessage || siteConfig.whatsappPrefill);
  return `https://wa.me/${cleanNumber}?text=${message}`;
}
