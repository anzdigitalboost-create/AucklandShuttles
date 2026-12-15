# CLAUDE.md — Auckland Shuttles (aucklandshuttles.co.nz)

## What this repo is

The Auckland-focused storefront operated by Book A Ride NZ. React/Vite frontend
only — there is **no backend here**. All `/api/*` requests are proxied by
`vercel.json` to the live bookaride.co.nz platform (shared Neon database,
shared admin, shared Stripe). The booking page under `src/pages/BookNow.jsx`
and its components are copied **verbatim** from the bookaride.co.nz repo —
never edit them here (see "Booking page mirror" below).

Sibling storefronts on the same platform: `anzdigitalboost-create/Bookaridenz`
(bookaridenz.com) and `anzdigitalboost-create/Hibiscus-to-airport`.

## Booking page mirror — NO DRIFT

`frontend/scripts/sync-booking.mjs` holds the list of mirrored files and
`frontend/scripts/booking-mirror.json` records the source commit plus a hash
per file.

- `npm run check:booking` runs before every build and **fails the build** if
  any mirrored file differs from the manifest.
- To change anything on the booking page: make the change in
  `Book-A-Ride-Gap-Digital/BookARide`, merge it there, then run
  `cd frontend && npm run sync:booking -- <path-to-BookARide>` here, commit the
  synced files + manifest, and ship.
- Never "fix" a drift failure by editing the mirrored files on this side.
- The mirrored files style themselves with `gold-*` Tailwind classes. In
  `tailwind.config.js`, `gold` is deliberately aliased to this site's `brand`
  palette so the booking page picks up the Auckland Shuttles colours. Do not
  remove that alias.

## Brand

- Name: **Auckland Shuttles**. The footer line reads "Operated by Gap Digital"
  (owner's wording, 2026-11-21 — do not change it back). The operator named on every page (About, Contact, Terms,
  Privacy, meta descriptions, structured data) is **Gap Digital** (owner, 2026-11-21).
  Confirmation emails and Stripe receipts still come from Book A Ride NZ, and the
  Google reviews shown are Book A Ride NZ's — the About and Contact pages say so
  in one sentence each; keep that sentence accurate until the platform changes.
- Colours (Tailwind): `brand` harbour blue, `ink` deep navy, `sun` amber
  accent. Use these names in this repo's own components, not `gold`.
- Logo: `src/components/Logo.jsx` (mark matches `public/favicon.svg`).
- Phone: 022 355 2808. Email: info@bookaride.co.nz. Both live in
  `src/config/siteConfig.js` — import from there, never hard-code in new UI.

## Tracking

Google Tag Manager container `GTM-KWZNCMBQ` is installed in
`frontend/index.html` (head script + body noscript), added at the owner's
request on 2026-11-27. GA4 and any ad tags are configured inside GTM, not in
this repo. It loads on every page, including the mirrored booking pages. The
platform repo's "no third-party tracker" rule covers the platform, and the
owner chose not to change it; do not add GTM there without their say-so.

## Content rules

- Keyword focus: "Auckland shuttle", "Auckland airport shuttle", plus the area
  pages. Copy must stay distinct from bookaride.co.nz and bookaridenz.com —
  do not paste their text here (duplicate content hurts all three sites).
- No invented testimonials, customer counts or ratings. Social proof comes
  only from the live `GoogleReviews` component.
- Do not state prices. Pricing is live on the booking page. The night
  surcharge (pickups 11pm–5:59am; $10, $15 or $20 per trip by vehicle size
  since the platform change of 2026-12-02, written here as "$10 to $20") and
  free child seats are platform rules and may be stated; re-check
  `api/_lib/pricing.js` in the platform repo before changing those lines.
- Booking rules that may be stated (platform, 2026-12-09): online bookings need
  at least 24 hours' notice, with shorter notice by phone; a flight number is
  required for airport trips; luggage counts are required. The home FAQ states
  the notice rule. Re-check the platform's booking page before changing it.
- Cancellation wording (owner, 2026-12-03): cancelling more than 24 hours
  before pickup refunds the fare but **not the card processing fee**, matching
  the booking page. Never write "full refund" or "free cancellation".
- Images: only self-hosted files in `frontend/public/images/` that have been
  visually verified. Never hotlink stock photos from this repo's own pages.
## Languages (i18n)

Every marketing page is fully translated into six languages: en, zh, ja, ko,
es, fr. All customer-facing text lives in `frontend/src/locales/<lang>.js` —
components contain no hard-coded copy, they call `t('section.key')`.

- `locales/en.js` is the source of truth. The other five files must mirror it
  exactly: same keys, same list lengths, same `{{placeholders}}`.
  `npm run check:locales` enforces this and runs before every build, so a
  missing translation **fails the build** instead of silently showing English.
- To change or add copy: edit `en.js`, then make the matching change in all
  five other files in the same commit.
- English page titles/descriptions and area copy come from
  `data/routes.js` (`META`) and `data/areas.js`; `en.js` imports them, so edit
  them there. Translations of those live in each locale under `meta` and
  `areas.<slug>`.
- Icons and links are paired with translated list items **by position** (see
  the `*_ICONS` arrays in each page). Reordering a list in the locales means
  reordering the matching array.
- Copy added after launch lives in two sub-folders that each locale file
  merges in at the bottom: `locales/trips/<lang>.js` (day-trip pages, exposed
  as `dayTrips.*`) and `locales/extra/<lang>.js` (pricing page, new suburb
  area translations, and additions to the airport, cruise, Hobbiton and home
  pages, exposed as `extra.*`). The same mirror rule and build check apply.
- **Each language has its own URL path.** English is the bare path
  (`/services`); the others are prefixed (`/ja/services`, `/zh/…`). Helpers
  are in `src/lib/lang.js`. `main.jsx` sets the router `basename` from the
  prefix, so components keep writing plain `<Link to="/services">` and stay
  in the visitor's language. Never hard-code a language prefix in a link.
  The language switcher navigates to the other language's URL. Old
  `?lang=xx` links are redirected to the prefixed URL in `main.jsx`.
- An unprefixed URL still follows a remembered choice or the browser language
  for the visitor, but its canonical stays English: the URL decides.
- English is in the main bundle; the other languages are lazy-loaded chunks
  (`src/i18n.js`), fetched only when a visitor uses that language.
- Suburb names, street names, "Auckland Shuttles" and "Book A Ride NZ" stay
  in English in every language.
- Not translated, by design: the booking page and payment-success page
  (mirrored verbatim from the platform — translate them there, not here) and
  the Terms and Privacy pages (English only, with a translated notice; do not
  machine-translate legal text without the owner's sign-off).
- Every translated route is prerendered in all six languages with its full
  page content (see "SEO infrastructure"). Pages marked `translated: false`
  in `data/routes.js` (booking, Terms, Privacy) are English only; pass
  `translated={false}` to `<PageMeta>` on such pages.

## SEO infrastructure

- Area landing pages (`/areas/<slug>`) are data-driven from
  `frontend/src/data/areas.js` — add an area there and the route, footer
  link, home-page card, prerender snapshot and sitemap entry all follow.
  Besides the five regions there are suburb pages (Howick, Papakura), added
  where Search Console showed suburb-level queries; their translations are in
  `locales/extra/<lang>.js` (`areas` export).
- Page titles and descriptions live in `META` in `frontend/src/data/routes.js`
  and are used by both `<PageMeta>` and the prerender step, so they cannot
  drift apart.
- Day-trip pages (`/day-trips` and `/day-trips/<slug>`) are driven by the slug
  list in `frontend/src/data/trips.js` plus `locales/trips/<lang>.js`. They
  describe private transport only: no tickets, no guiding, no prices. Only add
  a destination the business actually drives to.
  A trip may carry an optional sample day (`dayTitle`, `day`, `dayNote`;
  Rotorua and Waitomo do). It is an example timetable, not a package: keep the
  "example" note. `dayTrips.plan` holds the planning links shown on every trip
  page, paired by position with `PLAN_LINKS` in `TripLanding.jsx`.
- `/pricing` explains how the fixed price is worked out. It states no fares.
  Re-check `api/_lib/pricing.js` in the platform repo before changing it.
- `npm run build` runs three steps: the client build, a server build of
  `src/entry-server.jsx` into `.ssr/` (git-ignored), then
  `frontend/scripts/prerender.mjs`, which renders every route in every
  language to `dist/<route>/index.html` and `dist/<lang>/<route>/index.html`
  **with the page body**, not an empty shell, and writes `dist/sitemap.xml`
  (one entry per language URL). The build fails if a page renders no `<h1>`.
- Because pages are rendered at build time, code that runs during render must
  not touch `window`, `document` or `localStorage`; keep those in effects or
  event handlers.
- `vercel.json` sends URLs without a snapshot to `dist/app-shell.html`, an
  empty shell with no canonical, so they never pose as the home page. The
  Stripe return pages (`/payment-success`, `/payment/success`) get their own
  copy of that shell as static files, so they never depend on the rewrite.

## Deploy

Vercel project for this repo — domains aucklandshuttles.co.nz (redirects to
www) and www.aucklandshuttles.co.nz (canonical host: **www**). No environment
variables required. **Production deploys from `main`.**

Shipping: branch → `cd frontend && npm run build` must pass → push → PR →
squash-merge → confirm the deploy went live.
