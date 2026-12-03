"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Calendar, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/env";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const sampleDays = ["Tomorrow", "Thu", "Fri", "Mon"];
const sampleTimes = ["10:00 AM", "11:30 AM", "2:00 PM", "4:30 PM"];

export function CalendarEmbedBox({
  leadName,
  leadEmail,
}: {
  leadName?: string;
  leadEmail?: string;
}) {
  const router = useRouter();
  const [selectedDay, setSelectedDay] = React.useState(sampleDays[0]);
  const [selectedTime, setSelectedTime] = React.useState(sampleTimes[1]);

  if (siteConfig.calendarEmbedUrl) {
    const url = new URL(siteConfig.calendarEmbedUrl);
    if (leadName) url.searchParams.set("name", leadName);
    if (leadEmail) url.searchParams.set("email", leadEmail);

    return (
      <div className="overflow-hidden rounded-2xl border border-border bg-bg-deep">
        <iframe
          src={url.toString()}
          title="Azvyn AI Discovery Call Calendar"
          className="h-[580px] w-full border-0"
          loading="lazy"
        />
      </div>
    );
  }

  const handlePlaceholderConfirm = () => {
    trackEvent("booking_complete", {
      method: "calendar_placeholder",
      day: selectedDay,
      time: selectedTime,
    });
    router.push("/thank-you/booking");
  };

  return (
    <div className="rounded-2xl border border-border bg-bg-deep/85 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand-orange/40 bg-bg-surface text-brand-orange">
            <Calendar className="h-4 w-4" />
          </span>
          <div>
            <p className="font-heading text-base font-bold text-text-primary">
              30-Minute Automation Audit Call
            </p>
            <p className="text-xs text-text-muted">
              Calendar embed slot (connect Calendly / Cal.com / GHL via env)
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-surface px-3 py-1 text-xs text-text-secondary">
          <Clock className="h-3.5 w-3.5 text-brand-orange" /> 30 min
        </span>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
            Select Day
          </p>
          <div className="grid grid-cols-2 gap-2">
            {sampleDays.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={cn(
                  "rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer",
                  selectedDay === day
                    ? "border-brand-orange bg-brand-orange text-text-primary"
                    : "border-border bg-bg-surface text-text-secondary hover:border-brand-orange/45"
                )}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
            Select Time (Your Local TZ)
          </p>
          <div className="grid grid-cols-2 gap-2">
            {sampleTimes.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => setSelectedTime(time)}
                className={cn(
                  "rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer",
                  selectedTime === time
                    ? "border-brand-orange bg-brand-orange text-text-primary"
                    : "border-border bg-bg-surface text-text-secondary hover:border-brand-orange/45"
                )}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-border pt-5 sm:flex-row sm:items-center">
        <p className="inline-flex items-center gap-1.5 text-xs text-text-secondary">
          <CheckCircle2 className="h-4 w-4 text-brand-orange" />
          Selected: {selectedDay} at {selectedTime}
        </p>
        <Button type="button" onClick={handlePlaceholderConfirm} size="md">
          Confirm Time Slot
        </Button>
      </div>
    </div>
  );
}
