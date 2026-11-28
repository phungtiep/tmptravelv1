# TMP Travel — Architecture (Phase 1)

## Goal

A real OTA platform (Klook-inspired, own TMP branding) for tours, tickets,
private cars and airport transfers — Vietnamese + international customers,
Google Search/Ads ready, conversion-focused.

## Stack

Next.js 16 App Router (Cache Components enabled) + TypeScript strict, React 19,
Tailwind CSS v4, lucide-react, Zod + React Hook Form, Supabase (PostgreSQL /
Auth / Storage), TanStack Query (installed, used where it fits in later phases),
Vercel deployment. `next dev` uses Turbopack; production build uses the same.

## Routing & i18n

- `src/proxy.ts` (Next 16 Proxy — the `middleware` convention is deprecated)
  redirects locale-less paths to `/en/...`.
- All public pages live under `src/app/[locale]/` (`en` default, `vi`).
  `params`/`searchParams` are Promises (Next 16) — awaited inside
  Suspense-wrapped children on dynamic pages; static pages use
  `generateStaticParams`.
- Currency is a client context (`CurrencyProvider`): VND (real) / USD
  (display-only conversion at a labelled reference rate, 25,000đ/$).
- SEO slugs: `/en/mui-ne-jeep-tour`, `/vi/tour-mui-ne`, etc. (locale slugs in
  the catalogue; detail pages resolve both).

## Data flow

```
Browser ──► Server Components (catalogue from src/lib/data/products.ts)
        ──► POST /api/bookings (Zod validation → server price re-validation
              from products.ts → booking code TMP-YYYYMMDD-XXXX → Supabase
              insert if configured, else gitignored .data/bookings.json)
        ──► /booking/confirmation?code=… (sessionStorage + GET /api/bookings)
```

- **Never trust client prices.** `calculateTotal()` in `src/lib/bookings.ts`
  recomputes from the catalogue; quote-only products (`priceVnd: null`)
  cannot be booked until TMP Travel confirms a price.
- **Demo vs real.** `src/lib/data/products.ts` is the Phase 1 source of truth,
  clearly marked DEMO. Real prices: Mui Ne Jeep 3,400,000đ/group;
  Saigon–Cu Chi–Tay Ninh 3,300,000đ/group; HCMC→Vung Tau 1,100,000đ/leg;
  HCMC→Mui Ne/Phan Thiet 1,400,000đ/leg. Everything else is `priceKind:
  "from"` (reference price, UI-labelled) or `"quote"`. Ratings are always
  `null` — no fake reviews, no fake AggregateRating in JSON-LD.
- **Supabase** (`supabase/migrations/0001_init.sql`): profiles, categories,
  destinations, products, product_images, product_options,
  product_availability, vehicles, vehicle_routes, vehicle_pricing,
  vehicle_availability, bookings, booking_items, customers, payments,
  coupons, reviews, promotions. PK/FK/indexes/timestamps; RLS: public read
  on the catalogue, customers read only their own bookings, service-role
  key server-only (`src/lib/supabase/server.ts`).
- Seat convention: `vehicles.seats_total` = total seats incl. driver;
  passenger capacity = seats − 1.

## Booking engine

Statuses: `pending → awaiting_payment → paid → confirmed → completed`,
plus `cancelled`, `refunded`. Guest checkout allowed. Car bookings support
one-way / round-trip / hourly / daily, pickup/drop-off, vehicle type,
guests, luggage. Vehicle-availability conflict checking is a Phase 3 item
(the schema has `vehicle_availability`; the API does not yet block double
booking — see README).

## Payments — `src/lib/payments/adapter.ts`

One `PaymentProvider` interface; providers VNPay, MoMo, ZaloPay, Stripe,
Bank Transfer, Pay on Arrival. Phase 1 ships a **sandbox/mock provider only**,
clearly labelled, disabled in production. Real providers must verify results
server-side (return URL + webhook signature) before marking a booking paid.
`purchase` analytics fires only after verified payment, deduped by
transaction_id.

## SEO

Dynamic metadata + canonical + hreflang (en/vi) per page; `sitemap.ts`,
`robots.ts` (noindex `/api/`, `/admin/`, `/*/booking/`, `/*/account/`);
JSON-LD Organization/TravelAgency + TouristTrip/Offer + BreadcrumbList
(`src/components/JsonLd.tsx`, `<` escaped); AggregateRating/Review omitted
until real data exists. Semantic HTML, `next/image` (AVIF/WebP), Unsplash
images with alt text.

## Analytics — `src/lib/analytics.ts`

Env-gated GTM/GA4 dataLayer pushes: page_view, view_item, search,
select_item, begin_checkout, add_payment_info, purchase (verified only),
generate_lead, click_call, click_whatsapp, submit_booking_form. No-ops when
no GTM/GA IDs are set.

## Admin — `/admin`

Phase 1: read-only demo dashboard (stats from the local booking store +
demo catalogue tables). **No auth enforcement yet** — protect with Supabase
Auth + `profiles.is_admin` before going live.

## Phase 1 — what is done / what is next

Done: scaffold, design system (deep blue #0B3D91, teal, orange CTA #FF6B35),
homepage (all sections), search/filter/sort, product detail + booking widget,
checkout + confirmation, private-car + airport-transfer pages, contact/about/
legal pages, account stub, admin read-only, API bookings, SEO, analytics stubs,
Supabase schema + seed, README + this doc.

Next (Phase 2–6): Supabase-backed catalogue (replace demo layer), real
payments, admin write access + auth, vehicle availability conflict checks,
Google Ads landing pages, GA4/GTM wiring, production deploy + domain.
