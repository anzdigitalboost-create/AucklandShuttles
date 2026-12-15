import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { DoorOpen, Clock, Users, Route, CalendarCheck, Mountain, MapPin, ArrowRight, BadgeDollarSign, Plane, Ship } from 'lucide-react'
import PageMeta from '../PageMeta'
import { PageHero, SectionHeading, FeatureGrid, Faq, CtaBand, withIcons } from '../Sections'
import { TRIPS } from '../../data/trips'

// Icons pair with dayTrips.items.<slug>.features by position.
const FEATURE_ICONS = [Clock, CalendarCheck, Mountain, Route, Users, DoorOpen]
// Paths and icons pair with dayTrips.plan.links by position.
const PLAN_LINKS = [
  { path: '/pricing', icon: BadgeDollarSign },
  { path: '/auckland-airport-shuttle', icon: Plane },
  { path: '/cruise-transfers', icon: Ship },
]

/** Cards linking to the other day trips, shown under every trip page. */
export function TripLinks({ exclude }) {
  const { t } = useTranslation()
  const cards = [
    { slug: 'hobbiton', path: '/hobbiton-transfers', ...t('dayTrips.hobbitonCard') },
    ...TRIPS.map((slug) => ({
      slug,
      path: `/day-trips/${slug}`,
      name: t(`dayTrips.items.${slug}.name`),
      card: t(`dayTrips.items.${slug}.card`),
      facts: t(`dayTrips.items.${slug}.facts`),
    })),
  ].filter((c) => c.slug !== exclude)

  return (
    <div className={`grid grid-cols-1 gap-6 ${cards.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
      {cards.map(({ slug, path, name, card, facts }) => (
        <Link
          key={slug}
          to={path}
          className="group flex flex-col bg-white rounded-2xl p-7 border border-slate-200 hover:border-brand-200 hover:shadow-lg transition-all duration-300"
        >
          <h3 className="flex items-center gap-2 text-lg font-bold text-ink mb-2">
            <MapPin className="w-5 h-5 text-brand shrink-0" /> {name}
          </h3>
          <p className="text-slate-600 text-[15px] leading-relaxed mb-4">{card}</p>
          <p className="text-sm text-slate-500 mb-5">{facts.join(' · ')}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 text-brand font-semibold text-sm">
            {t('dayTrips.hub.more')} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>
      ))}
    </div>
  )
}

/** Pointer to the fixed-price day tour packages (/hobbiton-tours, mirrored from the platform). */
export function PackagesBanner() {
  const { t } = useTranslation()
  return (
    <section className="section-padding pt-0">
      <div className="container-max">
        <div className="max-w-3xl mx-auto rounded-3xl border border-brand-200 bg-brand-50/60 p-8 text-center">
          <h2 className="text-2xl font-extrabold text-ink mb-3 tracking-tight">{t('dayTrips.packages.title')}</h2>
          <p className="text-slate-600 leading-relaxed mb-5">{t('dayTrips.packages.text')}</p>
          <Link to="/hobbiton-tours" className="inline-flex items-center gap-1.5 text-brand font-semibold hover:underline">
            {t('dayTrips.packages.link')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function MoreTrips({ exclude }) {
  const { t } = useTranslation()
  return (
    <section className="section-padding">
      <div className="container-max">
        <SectionHeading eyebrow={t('dayTrips.hub.listEyebrow')} title={t('dayTrips.moreTitle')} />
        <TripLinks exclude={exclude} />
        <p className="text-center mt-8">
          <Link to="/day-trips" className="text-brand font-semibold hover:underline">{t('dayTrips.allTrips')}</Link>
        </p>
      </div>
    </section>
  )
}

/** Links to the pages people need next when planning a trip. */
function PlanLinks() {
  const { t } = useTranslation()
  return (
    <section className="section-padding pt-0">
      <div className="container-max">
        <h2 className="text-2xl font-extrabold text-ink text-center mb-8 tracking-tight">{t('dayTrips.plan.linksTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t('dayTrips.plan.links').map(({ title, text }, i) => {
            const { path, icon: Icon } = PLAN_LINKS[i]
            return (
              <Link key={path} to={path} className="group flex gap-4 bg-white rounded-2xl p-6 border border-slate-200 hover:border-brand-200 hover:shadow-lg transition-all duration-300">
                <Icon className="w-6 h-6 text-brand shrink-0 mt-0.5" />
                <span>
                  <span className="flex items-center gap-1.5 font-bold text-ink mb-1">
                    {title} <ArrowRight className="w-4 h-4 text-brand group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="block text-slate-600 text-[15px] leading-relaxed">{text}</span>
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function TripLanding({ trip }) {
  const { t, i18n } = useTranslation()
  const k = `dayTrips.items.${trip}`
  // A sample day is optional: Rotorua and Waitomo have one.
  const hasDay = i18n.exists(`${k}.day`)
  return (
    <div className="bg-white">
      <PageMeta title={t(`${k}.metaTitle`)} description={t(`${k}.metaDesc`)} />

      <PageHero eyebrow={t(`${k}.eyebrow`)} icon={Mountain} title={t(`${k}.title`)} accent={t(`${k}.accent`)}>
        {t(`${k}.lead`)}
      </PageHero>

      <section className="section-padding">
        <div className="container-max">
          <SectionHeading eyebrow={t(`${k}.facts`).join(' · ')} title={t(`${k}.featTitle`)} />
          <FeatureGrid items={withIcons(t(`${k}.features`), FEATURE_ICONS)} cols={3} />
        </div>
      </section>

      {hasDay && (
        <section className="section-padding bg-slate-50">
          <div className="container-max">
            <SectionHeading eyebrow={t('dayTrips.plan.dayEyebrow')} title={t(`${k}.dayTitle`)} />
            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t(`${k}.day`).map(({ title, text }, i) => (
                <li key={title} className="bg-white rounded-2xl p-6 border border-slate-200">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-brand text-white font-bold mb-4">{i + 1}</span>
                  <h3 className="font-bold text-ink mb-2">{title}</h3>
                  <p className="text-slate-600 text-[15px] leading-relaxed">{text}</p>
                </li>
              ))}
            </ol>
            <p className="text-center text-slate-500 text-sm mt-8 max-w-2xl mx-auto">{t(`${k}.dayNote`)}</p>
          </div>
        </section>
      )}

      {trip === 'waitomo-caves' && <div className="pt-16 lg:pt-24"><PackagesBanner /></div>}

      <section className={`section-padding ${hasDay ? '' : 'bg-slate-50'}`}>
        <div className="container-max">
          <SectionHeading eyebrow={t('common.questions')} title={t(`${k}.faqTitle`)} />
          <Faq items={t(`${k}.faqs`)} />
        </div>
      </section>

      <PlanLinks />

      <MoreTrips exclude={trip} />

      <CtaBand title={t(`${k}.ctaTitle`)} />
    </div>
  )
}
