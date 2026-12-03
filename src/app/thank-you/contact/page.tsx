import type { Metadata } from "next";
import { ThankYouShell } from "@/components/sections/ThankYouShell";

export const metadata: Metadata = {
  title: "Message Received",
  description: "Thank you for contacting Azvyn AI.",
  robots: { index: false, follow: false },
};

export default function ThankYouContactPage() {
  return (
    <ThankYouShell
      badge="Message Sent"
      title="Thanks for reaching out to Azvyn AI."
      description="We received your message and aim to respond within one business day (usually much sooner)."
      nextSteps={[
        "We review your inquiry and route it directly to a builder—not a generic ticket queue.",
        "If your request is time-sensitive, tap the WhatsApp button below.",
        "Meanwhile, feel free to explore our demo builds and service breakdowns.",
      ]}
    />
  );
}
