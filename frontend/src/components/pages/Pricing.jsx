import { useTranslation } from 'react-i18next'
import { BadgeDollarSign, Route, Users, Car, Moon, Baby, Receipt } from 'lucide-react'
import PageMeta from '../PageMeta'
import { PageHero, SectionHeading, FeatureGrid, Faq, CtaBand, withIcons } from '../Sections'

// Icons pair with extra.pricing.factors by position.
const FACTOR_ICONS = [Route, Users, Car, Moon, Baby, Receipt]

export default function Pricing() {
  const { t } = useTranslation()
  const steps = t('extra.pricing.steps')
  return (
    <div className="bg-white">
      <PageMeta title={t('extra.pricing.metaTitle')} description={t('extra.pricing.metaDesc')} />

      <PageHero eyebrow={t('extra.pricing.eyebrow')} icon={BadgeDollarSign} title={t('extra.pricing.title')} accent={t('extra.pricing.accent')}>
        {t('extra.pricing.lead')}
      </PageHero>

      <section className="section-padding">
        <div className="container-max">
          <SectionHeading eyebrow={t('extra.pricing.factorsEyebrow')} title={t('extra.pricing.factorsTitle')} />
          <FeatureGrid items={withIcons(t('extra.pricing.factors'), FACTOR_ICONS)} cols={3} />
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-max">
          <SectionHeading eyebrow={t('extra.pricing.stepsEyebrow')} title={t('extra.pricing.stepsTitle')} />
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map(({ title, text }, i) => (
              <li key={title} className="bg-white rounded-2xl p-7 border border-slate-200">
                <span className="flex w-10 h-10 items-center justify-center rounded-full bg-brand text-white font-bold mb-5">{i + 1}</span>
                <h3 className="text-lg font-bold text-ink mb-2">{title}</h3>
                <p className="text-slate-600 text-[15px] leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <SectionHeading eyebrow={t('common.questions')} title={t('extra.pricing.faqTitle')} />
          <Faq items={t('extra.pricing.faqs')} />
        </div>
      </section>

      <CtaBand title={t('extra.pricing.ctaTitle')} />
    </div>
  )
}
