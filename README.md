# Azvyn AI Marketing Website

Marketing site and lead capture funnel for **Azvyn AI** (*"Intelligent automation. Real business growth."*), built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lenis, React Hook Form, Zod, and Radix UI primitives.

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env.local` and configure your environment variables:

```bash
cp .env.example .env.local
```

3. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (e.g. `https://azvyn.ai`) |
| `NEXT_PUBLIC_SHOW_ANNOUNCEMENT` | `"true"` to show the top announcement bar (default `"false"`) |
| `NEXT_PUBLIC_SHOW_TESTIMONIALS` | `"true"` to swap "Our promises" for approved testimonials (default `"false"`) |
| `N8N_WEBHOOK_URL` | Server-side webhook URL receiving `/api/lead` form payloads |
| `GHL_WEBHOOK_URL` | Optional GoHighLevel webhook URL receiving `/api/lead` payloads |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits-only WhatsApp number for CTA links and floating button |
| `NEXT_PUBLIC_WHATSAPP_PREFILL` | Default prefilled WhatsApp message |
| `NEXT_PUBLIC_CALENDAR_EMBED_URL` | Calendly, Cal.com, or GoHighLevel calendar embed URL |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public contact email displayed in footer & legal pages |
| `NEXT_PUBLIC_GA4_ID` | Google Analytics 4 Measurement ID (`G-XXXXXXXXXX`) |

## Voice Demo Audio Slot

To enable live audio playback on the homepage Demo section and the `/services/ai-voice-agents` hero player, place your recorded sample call at:

```text
public/demo/voice-demo.mp3
```

When the file is absent, the player automatically runs a synchronized transcript simulation without firing failing audio requests.

## Customizing Placeholders Before Launch

Before going live, replace the explicit placeholders in:
- `src/components/sections/HowWeWorkSection.tsx` (`[PLACEHOLDER: 2-4]`)
- `src/components/sections/WhyAzvynSection.tsx` (founder photo, name, and one-line background)
- `src/components/sections/PromisesOrTestimonialsSection.tsx` (add verified client quotes and enable `NEXT_PUBLIC_SHOW_TESTIMONIALS=true` when ready)

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Production build (`next build`)
- `npm run start` — Serve production Node.js server (`next start`)
- `npm run lint` — Run ESLint checks
- `npx tsc --noEmit` — Run TypeScript type check

## Deploying on Hostinger (Node.js Hosting)

Because this app uses Next.js App Router features (`POST /api/lead`, server-rendered `/free-automation-audit`, dynamic `opengraph-image`, `sitemap.ts`, and `robots.ts`), deploy it to **Hostinger Node.js Web App hosting** (Business/Cloud Node.js App or VPS) rather than static-only HTML hosting:

1. Connect your GitHub repository (`https://github.com/Sajja-dkhan/Azvyn-AI.git`, branch `main`) in Hostinger **Websites → Add Website → Node.js Web App** (or pull via SSH on VPS).
2. Set **Node.js version** to **20.x** or **22.x** (matches `engines.node >= 20.9.0`).
3. Set **Build command**: `npm run build`
4. Set **Start command**: `npm run start`
5. Add your production environment variables from `.env.example` (especially `NEXT_PUBLIC_SITE_URL`, `N8N_WEBHOOK_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CALENDAR_EMBED_URL`, `NEXT_PUBLIC_GA4_ID`).
6. Deploy and verify `https://yourdomain.com/`, `/api/lead`, `/sitemap.xml`, and `/robots.txt`.
