'use client'

import { useLanguageStore } from '@/lib/i18n'
import { ScrollReveal } from './scroll-reveal'

export function Pricing() {
  const { t } = useLanguageStore()

  const includedItems = [
    t.pricing.liveClasses,
    t.pricing.assessmentExams,
    t.pricing.helpline,
    t.pricing.certificate,
    t.pricing.renewalBenefits,
  ]

  return (
    <section className="py-24 max-sm:py-16 overflow-x-hidden" id="pricing">
      <div className="container">
        <ScrollReveal>
          <div className="max-w-[830px] mx-auto mb-[42px] text-center">
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-extrabold tracking-wider uppercase"
              style={{
                color: '#00e6a6',
                background: 'rgba(0, 230, 166, 0.08)',
                border: '1px solid rgba(0, 230, 166, 0.16)',
              }}
            >
              {t.pricing.badge}
            </span>
            <h2 className="mt-[18px] text-[clamp(34px,5vw,48px)] leading-[1.2] font-black">
              {t.pricing.title}
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-8 items-stretch max-lg:grid-cols-1 max-sm:grid-cols-1">
          {/* Madrasha card */}
          <ScrollReveal>
            <article
              className="relative p-[34px] rounded-[34px] overflow-hidden max-sm:p-5"
              style={{
                border: '1px solid rgba(56, 189, 248, 0.24)',
                background:
                  'radial-gradient(circle at top right, rgba(56, 189, 248, 0.16), transparent 46%), rgba(255, 255, 255, 0.06)',
                boxShadow: '0 24px 80px rgba(0, 0, 0, 0.42)',
                backdropFilter: 'blur(22px)',
              }}
            >
              <span
                className="inline-flex mb-[18px] px-[13px] py-2 rounded-full text-[#94a3b8] text-[13px] font-extrabold"
                style={{
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                {t.pricing.madrashaBg}
              </span>
              <h3 className="text-2xl leading-[1.25] font-extrabold">
                {t.pricing.madrashaBg}
              </h3>
              <div className="my-6 text-[#38bdf8] text-[clamp(56px,8vw,78px)] leading-[0.95] font-black">
                {t.pricing.madrashaPrice}
              </div>
              <div className="grid grid-cols-2 gap-3 mb-6 max-sm:grid-cols-1">
                <div className="p-3.5 rounded-2xl bg-white/[0.055] text-[#cbd5e1] font-bold leading-[1.6]">
                  <strong className="block text-white">{t.pricing.duration}</strong>{t.pricing.madrashaDurationValue}
                </div>
                <div className="p-3.5 rounded-2xl bg-white/[0.055] text-[#cbd5e1] font-bold leading-[1.6]">
                  <strong className="block text-white">{t.pricing.target}</strong>{t.pricing.madrashaTargetValue}
                </div>
              </div>
              <ul className="grid gap-[11px] list-none m-0 p-0 text-[#cbd5e1] font-bold">
                {includedItems.map(
                  (item, i) => (
                    <li key={i} className="flex items-center gap-0">
                      <span className="inline-grid place-items-center w-5 h-5 mr-2 rounded-full text-[#06110d] bg-[#00e6a6] text-xs font-black">
                        ✓
                      </span>
                      {item}
                    </li>
                  )
                )}
              </ul>
            </article>
          </ScrollReveal>

          {/* General card */}
          <ScrollReveal>
            <article
              className="relative p-[34px] rounded-[34px] overflow-hidden max-sm:p-5"
              style={{
                border: '1px solid rgba(251, 191, 36, 0.36)',
                background:
                  'radial-gradient(circle at top right, rgba(251, 191, 36, 0.18), transparent 46%), rgba(255, 255, 255, 0.07)',
                boxShadow:
                  '0 24px 80px rgba(0, 0, 0, 0.42), 0 0 0 1px rgba(251, 191, 36, 0.12), 0 0 74px rgba(251, 191, 36, 0.08)',
                backdropFilter: 'blur(22px)',
              }}
            >
              {/* Ribbon */}
              <div
                className="absolute top-[22px] right-[-44px] w-[190px] py-2 rotate-[35deg] text-[#1b1304] text-center font-['Inter'] text-xs font-black uppercase"
                style={{ background: '#fbbf24' }}
              >
                {t.pricing.mostPopular}
              </div>
              <span
                className="inline-flex mb-[18px] px-[13px] py-2 rounded-full text-[#94a3b8] text-[13px] font-extrabold"
                style={{
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                {t.pricing.generalBg}
              </span>
              <h3 className="text-2xl leading-[1.25] font-extrabold">
                {t.pricing.generalBg}
              </h3>
              <div className="my-6 text-[#fbbf24] text-[clamp(56px,8vw,78px)] leading-[0.95] font-black">
                {t.pricing.generalPrice}
              </div>
              <div className="grid grid-cols-2 gap-3 mb-6 max-sm:grid-cols-1">
                <div className="p-3.5 rounded-2xl bg-white/[0.055] text-[#cbd5e1] font-bold leading-[1.6]">
                  <strong className="block text-white">{t.pricing.duration}</strong>{t.pricing.generalDurationValue}
                </div>
                <div className="p-3.5 rounded-2xl bg-white/[0.055] text-[#cbd5e1] font-bold leading-[1.6]">
                  <strong className="block text-white">{t.pricing.target}</strong>{t.pricing.generalTargetValue}
                </div>
              </div>
              <ul className="grid gap-[11px] list-none m-0 p-0 text-[#cbd5e1] font-bold">
                {includedItems.map(
                  (item, i) => (
                    <li key={i} className="flex items-center gap-0">
                      <span className="inline-grid place-items-center w-5 h-5 mr-2 rounded-full text-[#06110d] bg-[#00e6a6] text-xs font-black">
                        ✓
                      </span>
                      {item}
                    </li>
                  )
                )}
              </ul>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
