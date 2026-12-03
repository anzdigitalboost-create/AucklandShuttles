// Central SEO route manifest — consumed by scripts/prerender.mjs at build
// time to emit a static, crawlable index.html per route (unique title,
// description, canonical, hreflang) plus sitemap.xml. Titles/descriptions
// for the static pages mirror the <PageMeta> values inside each page
// component — keep them in sync when page meta changes.
import { AREAS } from './areas.js'
import { TRIPS } from './trips.js'
import tripsEn from '../locales/trips/en.js'
import extraEn from '../locales/extra/en.js'

export const META = {
  home: {
    title: null, // default site title
    desc: 'Auckland shuttle service to and from Auckland Airport. Private door-to-door shuttles across Auckland, 24/7, fixed prices and flight tracking. Book online in 60 seconds.',
  },
  bookNow: {
    title: 'Book an Auckland Shuttle Online',
    desc: 'Book your Auckland shuttle in 60 seconds. Live fixed pricing, secure card payment, flight tracking and instant email confirmation.',
  },
  airport: {
    title: 'Auckland Airport Shuttle — Private, Door to Door',
    desc: 'Private Auckland Airport shuttle to and from any Auckland address. Your own vehicle, no shared stops, flight tracking, free child seats and one fixed price. Book online 24/7.',
  },
  services: {
    title: 'Auckland Shuttle Services — Airport, Cruise & Group',
    desc: 'Auckland shuttle services: airport shuttles, private point-to-point shuttles, cruise terminal transfers, Hobbiton day trips and group transport for up to 11 passengers per vehicle.',
  },
  cruise: {
    title: 'Auckland Cruise Terminal Shuttle — Port to Airport',
    desc: 'Private shuttle between Auckland cruise terminals, Auckland Airport and city hotels. Luggage-friendly vans for up to 11 passengers, fixed prices, book online.',
  },
  hobbiton: {
    title: 'Auckland to Hobbiton Shuttle — Private Day Trip',
    desc: 'Private shuttle from Auckland to the Hobbiton Movie Set in Matamata and back. Your own vehicle and schedule, one fixed price per vehicle for up to 11 passengers.',
  },
  about: {
    title: 'About Auckland Shuttles',
    desc: 'Auckland Shuttles is the Auckland airport and private shuttle service operated by Gap Digital — local drivers, modern Toyota Hiace vans and online booking with fixed prices.',
  },
  terms: {
    title: 'Terms & Conditions',
    desc: 'Booking terms for Auckland Shuttles, operated by Gap Digital: payment, cancellation and refunds, waiting time, luggage and liability.',
  },
  privacy: {
    title: 'Privacy Policy',
    desc: 'How Auckland Shuttles and its operator Gap Digital collect, use and protect your personal information.',
  },
  contact: {
    title: 'Contact Auckland Shuttles',
    desc: 'Contact Auckland Shuttles on 022 355 2808 or by email. Book online 24/7 for an instant fixed price on any Auckland shuttle.',
  },
}

// `titleKey` / `descKey` name the same text in the locale files, so the
// prerender step can write each page's head in every language. Pages marked
// `translated: false` exist in English only and get no language versions.
const STATIC_ROUTES = [
  { path: '/', ...META.home, descKey: 'meta.home.desc', priority: 1.0, changefreq: 'weekly' },
  { path: '/auckland-airport-shuttle', ...META.airport, titleKey: 'meta.airport.title', descKey: 'meta.airport.desc', priority: 0.9, changefreq: 'monthly' },
  { path: '/book-now', ...META.bookNow, translated: false, body: false, priority: 0.9, changefreq: 'monthly' },
  // Fixed-price day tours, mirrored from the platform (English only, loaded on demand).
  { path: '/hobbiton-tours', title: 'Private Hobbiton Day Tours from Auckland', desc: 'Private Hobbiton day tours from anywhere in Auckland from $650 per vehicle, GST included. Add the Waitomo Glowworm Caves. Book and pay online.', translated: false, body: false, priority: 0.8, changefreq: 'monthly' },
  { path: '/services', ...META.services, titleKey: 'meta.services.title', descKey: 'meta.services.desc', priority: 0.8, changefreq: 'monthly' },
  { path: '/cruise-transfers', ...META.cruise, titleKey: 'meta.cruise.title', descKey: 'meta.cruise.desc', priority: 0.7, changefreq: 'monthly' },
  { path: '/hobbiton-transfers', ...META.hobbiton, titleKey: 'meta.hobbiton.title', descKey: 'meta.hobbiton.desc', priority: 0.7, changefreq: 'monthly' },
  { path: '/day-trips', title: tripsEn.hub.metaTitle, desc: tripsEn.hub.metaDesc, titleKey: 'dayTrips.hub.metaTitle', descKey: 'dayTrips.hub.metaDesc', priority: 0.8, changefreq: 'monthly' },
  { path: '/pricing', title: extraEn.pricing.metaTitle, desc: extraEn.pricing.metaDesc, titleKey: 'extra.pricing.metaTitle', descKey: 'extra.pricing.metaDesc', priority: 0.6, changefreq: 'monthly' },
  { path: '/about', ...META.about, titleKey: 'meta.about.title', descKey: 'meta.about.desc', priority: 0.5, changefreq: 'yearly' },
  { path: '/contact', ...META.contact, titleKey: 'meta.contact.title', descKey: 'meta.contact.desc', priority: 0.5, changefreq: 'yearly' },
  { path: '/terms-and-conditions', ...META.terms, translated: false, priority: 0.3, changefreq: 'yearly' },
  { path: '/privacy-policy', ...META.privacy, translated: false, priority: 0.3, changefreq: 'yearly' },
]

const AREA_ROUTES = Object.entries(AREAS).map(([slug, a]) => ({
  path: `/areas/${slug}`,
  title: a.seoTitle,
  desc: a.seoDesc,
  titleKey: `areas.${slug}.seoTitle`,
  descKey: `areas.${slug}.seoDesc`,
  priority: 0.8,
  changefreq: 'monthly',
}))

const TRIP_ROUTES = TRIPS.map((slug) => ({
  path: `/day-trips/${slug}`,
  title: tripsEn.items[slug].metaTitle,
  desc: tripsEn.items[slug].metaDesc,
  titleKey: `dayTrips.items.${slug}.metaTitle`,
  descKey: `dayTrips.items.${slug}.metaDesc`,
  priority: 0.7,
  changefreq: 'monthly',
}))

export const ROUTES = [...STATIC_ROUTES, ...AREA_ROUTES, ...TRIP_ROUTES]

// Pages with no language versions: English-only routes plus the Stripe return
// pages. The language switcher must not reload these (see LanguageSelector).
export const UNTRANSLATED_PATHS = [
  ...ROUTES.filter((r) => r.translated === false).map((r) => r.path),
  '/payment-success',
  '/payment/success',
]
