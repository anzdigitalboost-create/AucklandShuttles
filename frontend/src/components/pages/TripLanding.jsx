import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { DoorOpen, Clock, Users, Route, CalendarCheck, Mountain, MapPin, ArrowRight } from 'lucide-react'
import PageMeta from '../PageMeta'
import { PageHero, SectionHeading, FeatureGrid, Faq, CtaBand, withIcons } from '../Sections'
import { TRIPS } from '../../data/trips'

// Icons pair with dayTrips.items.<slug>.features by position.
const FEATURE_ICONS = [Clock, CalendarCheck, Mountain, Route, Users, DoorOpen]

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

export default function TripLanding({ trip }) {
  const { t } = useTranslation()
  const k = `dayTrips.items.${trip}`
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

      {trip === 'waitomo-caves' && <PackagesBanner />}

      <section className="section-padding bg-slate-50">
        <div className="container-max">
          <SectionHeading eyebrow={t('common.questions')} title={t(`${k}.faqTitle`)} />
          <Faq items={t(`${k}.faqs`)} />
        </div>
      </section>

      <MoreTrips exclude={trip} />

      <CtaBand title={t(`${k}.ctaTitle`)} />
    </div>
  )
}
