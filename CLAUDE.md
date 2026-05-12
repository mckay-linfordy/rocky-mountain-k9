# Rocky Mountain K9 — CLAUDE.md

## Project Overview
Rocky Mountain K9 is a Next.js 15 (App Router) website for a fictional Colorado premium dog care company. This is a real-world-style marketing/service site.

## Tech Stack
- **Framework**: Next.js 15 App Router (TypeScript)
- **Styling**: Tailwind CSS v4
- **AI Chatbot**: Anthropic SDK (`@anthropic-ai/sdk`) — Claude Haiku 4.5
- **Booking**: External Gingr portal (no custom form)

## Brand Colors
- Forest Green (primary): `#2D5016`
- Forest Green Dark: `#1e3810`
- Copper (accent): `#B87333`
- Cream (background): `#FAF7F2`

## Key Rules
1. **All booking CTAs** link to: `https://rockymtnk9.portal.gingrapp.com/public/login`
2. **Always show K9 Club pricing** alongside regular pricing ($29/mo, 20% off all services)
3. **5 locations always** — Denver, Boulder, Fort Collins, Colorado Springs, Aurora
4. **Never hardcode a single location** — use `LOCATIONS` from `lib/data.ts`
5. **Linfordy credit** in footer

## Architecture
```
lib/data.ts          — All locations, services, pricing, boarding tiers
app/layout.tsx       — Root layout with Header, Footer, ChatWidget
app/page.tsx         — Homepage
app/services/[slug]/ — 7 service pages (static params from SERVICES)
app/locations/[slug]/ — 5 location pages (static params from LOCATIONS)
app/about/           — About page
app/contact/         — Contact page
app/memberships/     — K9 Club membership page
app/faq/             — Expanded FAQ with schema
app/api/chat/        — Claude Haiku streaming API route
app/components/
  Header.tsx         — Nav with dropdowns for all services/locations
  Footer.tsx         — Full footer with Linfordy credit
  ChatWidget.tsx     — AI chat widget (Rocky, the K9 assistant)
  Breadcrumbs.tsx    — Breadcrumb nav with JSON-LD schema
  BookingCTA.tsx     — Reusable booking CTA section
```

## All 5 Locations
| City | Phone | Slug |
|------|-------|------|
| Denver | (303) 555-0101 | denver |
| Boulder | (720) 555-0202 | boulder |
| Fort Collins | (970) 555-0303 | fort-collins |
| Colorado Springs | (719) 555-0404 | colorado-springs |
| Aurora | (720) 555-0505 | aurora |

## All 7 Services
boarding, daycare, training, grooming, spa, transport, puppy

## Boarding Tiers (5 tiers)
Standard Suite $55/$44 · Deluxe Suite $75/$60 · Premium Villa $95/$76 · Family Suite $110/$88 · Presidential Suite $145/$116
(regular/K9 Club prices)

## Environment Variables
- `ANTHROPIC_API_KEY` — required for chat widget

## Dev
```bash
npm run dev    # localhost:3000
npm run build  # production build
```
