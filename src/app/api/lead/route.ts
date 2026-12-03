import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const leadSchema = z.object({
  type: z.enum(["audit", "contact", "newsletter"]).default("contact"),
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(180),
  company: z.string().trim().max(140).optional(),
  industry: z.string().trim().max(100).optional(),
  bottleneck: z.string().trim().max(500).optional(),
  tools: z.string().trim().max(240).optional(),
  teamSize: z.string().trim().max(60).optional(),
  budgetRange: z.string().trim().max(80).optional(),
  timeline: z.string().trim().max(80).optional(),
  message: z.string().trim().max(2000).optional(),
  utmSource: z.string().trim().max(120).optional(),
  utmMedium: z.string().trim().max(120).optional(),
  utmCampaign: z.string().trim().max(120).optional(),
  website: z.string().optional(), // honeypot
});

// Simple in-memory sliding-window rate limiter per IP
const rateMap = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 8;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateMap.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    rateMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateMap.set(ip, timestamps);
  return false;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check your submission fields.", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Silent honeypot success to avoid tipping off bots
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const payload = {
    ...data,
    receivedAt: new Date().toISOString(),
    source: "azvyn-website",
  };

  const forwardTargets = [
    process.env.N8N_WEBHOOK_URL,
    process.env.GHL_WEBHOOK_URL,
  ].filter((url): url is string => Boolean(url && url.trim().length > 0));

  for (const targetUrl of forwardTargets) {
    try {
      await fetch(targetUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error(`Failed forwarding lead to webhook:`, err);
    }
  }

  return NextResponse.json({ ok: true });
}
