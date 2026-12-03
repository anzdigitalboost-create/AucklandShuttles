import { useTranslation } from 'react-i18next'
import { Mountain, Car, BadgeDollarSign, Ticket, DoorOpen, Users, Baby } from 'lucide-react'
import PageMeta from '../PageMeta'
import { PageHero, SectionHeading, FeatureGrid, Faq, CtaBand, withIcons } from '../Sections'
import { TripLinks, PackagesBanner } from './TripLanding'

// Icons pair with dayTrips.hub.how by position.
const HOW_ICONS = [Car, BadgeDollarSign, Ticket, DoorOpen, Users, Baby]

export default function DayTrips() {
  const { t } = useTranslation()
  return (
    <div className="bg-white">
      <PageMeta title={t('dayTrips.hub.metaTitle')} description={t('dayTrips.hub.metaDesc')} />

      <PageHero eyebrow={t('dayTrips.hub.eyebrow')} icon={Mountain} title={t('dayTrips.hub.title')} accent={t('dayTrips.hub.accent')}>
        {t('dayTrips.hub.lead')}
      </PageHero>

      <section className="section-padding">
        <div className="container-max">
          <SectionHeading eyebrow={t('dayTrips.hub.listEyebrow')} title={t('dayTrips.hub.listTitle')} />
          <TripLinks />
        </div>
      </section>

      <PackagesBanner />

      <section className="section-padding bg-slate-50">
        <div className="container-max">
          <SectionHeading eyebrow={t('dayTrips.hub.howEyebrow')} title={t('dayTrips.hub.howTitle')} />
          <FeatureGrid items={withIcons(t('dayTrips.hub.how'), HOW_ICONS)} cols={3} />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <SectionHeading eyebrow={t('common.questions')} title={t('dayTrips.hub.faqTitle')} />
          <Faq items={t('dayTrips.hub.faqs')} />
        </div>
      </section>

      <CtaBand title={t('dayTrips.hub.ctaTitle')} />
    </div>
  )
}
