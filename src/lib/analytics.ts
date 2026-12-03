"use client";

export type AzvynEventName =
  | "audit_form_start"
  | "audit_form_submit"
  | "booking_complete"
  | "whatsapp_click"
  | "demo_interaction"
  | "cta_click";

declare global {
  interface Window {
    gtag?: (
      command: string,
      eventName: string,
      params?: Record<string, string | number | boolean>
    ) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(
  eventName: AzvynEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
  }
}
