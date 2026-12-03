import type { Metadata } from "next";
import { ThankYouShell } from "@/components/sections/ThankYouShell";

export const metadata: Metadata = {
  title: "Call Booked",
  description: "Your discovery call with Azvyn AI is scheduled.",
  robots: { index: false, follow: false },
};

export default function ThankYouBookingPage() {
  return (
    <ThankYouShell
      badge="Call Scheduled"
      title="We're looking forward to speaking with you."
      description="Your discovery call slot has been recorded. You'll receive a calendar invite and short pre-call reminder."
      nextSteps={[
        "Accept the calendar invitation so it stays locked on your schedule.",
        "Have your current CRM or lead channels handy if you'd like us to review them live.",
        "Need to reschedule? Reply directly to your confirmation or message us on WhatsApp.",
      ]}
    />
  );
}
