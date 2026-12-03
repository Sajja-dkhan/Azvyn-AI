import type { Metadata } from "next";
import { ThankYouShell } from "@/components/sections/ThankYouShell";

export const metadata: Metadata = {
  title: "Audit Request Received",
  description: "Thank you for requesting a Free Automation Audit with Azvyn AI.",
  robots: { index: false, follow: false },
};

export default function ThankYouAuditPage() {
  return (
    <ThankYouShell
      badge="Audit Confirmed"
      title="Your automation audit request is in."
      description="We are reviewing your workflow notes and tools so your 30-minute session starts with tailored recommendations right away."
      nextSteps={[
        "Check your email (and WhatsApp if provided) for confirmation details.",
        "Jot down your top 1–2 repetitive tasks or missed-lead moments.",
        "Join the call—you'll leave with a prioritized automation roadmap.",
      ]}
    />
  );
}
