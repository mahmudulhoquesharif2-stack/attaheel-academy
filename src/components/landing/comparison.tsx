'use client'

import { useLanguageStore } from '@/lib/i18n'
import { ScrollReveal } from './scroll-reveal'

export function Comparison() {
  const { t } = useLanguageStore()

  return (
    <section className="py-24 max-sm:py-16 overflow-x-hidden">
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
              {t.comparison.badge}
            </span>
            <h2 className="mt-[18px] text-[clamp(34px,5vw,48px)] leading-[1.2] font-black">
              {t.comparison.title}
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-[minmax(0,1fr)_86px_minmax(0,1fr)] gap-[22px] items-center max-lg:grid-cols-1 max-lg:gap-[18px]">
          <ScrollReveal>
            <article
              className="min-h-[300px] p-[30px] rounded-[28px] max-sm:p-5 max-sm:min-h-auto"
              style={{
                background: 'rgba(255, 255, 255, 0.055)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '-8px -8px 20px rgba(255, 255, 255, 0.035), 12px 16px 34px rgba(0, 0, 0, 0.54)',
                overflow: 'hidden',
                position: 'relative',
                backdropFilter: 'blur(22px)',
              }}
            >
              <h3 className="text-2xl leading-[1.25] font-extrabold text-[#fbbf24]">
                {t.comparison.whatIsSarf}
              </h3>
              <p className="mt-4 text-[#cbd5e1] text-lg leading-[1.8] max-sm:text-base">
                {t.comparison.whatIsSarfDesc}
              </p>
            </article>
          </ScrollReveal>

          <ScrollReveal>
            <div
              className="grid place-items-center w-[86px] h-[86px] rounded-full text-[#00e6a6] font-['Inter'] text-[34px] font-black max-lg:mx-auto"
              style={{
                background: 'rgba(0, 230, 166, 0.08)',
                border: '1px solid rgba(0, 230, 166, 0.18)',
                boxShadow: '0 0 40px rgba(0, 230, 166, 0.14)',
                animation: 'pulseArrow 2.4s ease-in-out infinite',
              }}
            >
              →
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <article
              className="min-h-[300px] p-[30px] rounded-[28px] max-sm:p-5 max-sm:min-h-auto"
              style={{
                background: 'rgba(255, 255, 255, 0.07)',
                border: '1px solid rgba(0, 230, 166, 0.18)',
                boxShadow: '0 24px 80px rgba(0, 0, 0, 0.42)',
                backdropFilter: 'blur(22px)',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <h3 className="text-2xl leading-[1.25] font-extrabold text-[#00e6a6]">
                {t.comparison.ourSolution}
              </h3>
              <p className="mt-4 text-[#cbd5e1] text-lg leading-[1.8] max-sm:text-base">
                {t.comparison.ourSolutionDesc}
              </p>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
