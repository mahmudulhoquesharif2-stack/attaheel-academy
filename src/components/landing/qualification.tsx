'use client'

import { useLanguageStore } from '@/lib/i18n'
import { ScrollReveal } from './scroll-reveal'

const STEP_KEYS = [
  { num: '1', textKey: 'step1' },
  { num: '2', textKey: 'step2' },
  { num: '3', textKey: 'step3' },
  { num: '4', textKey: 'step4' },
] as const

export function Qualification() {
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
              {t.qualification.badge}
            </span>
            <h2 className="mt-[18px] text-[clamp(34px,5vw,48px)] leading-[1.2] font-black">
              {t.qualification.title}
            </h2>
          </div>
        </ScrollReveal>

        <div className="relative grid grid-cols-4 gap-[18px] max-lg:grid-cols-2 max-sm:grid-cols-1">
          {/* Connecting line - desktop only */}
          <div
            className="absolute left-[12%] right-[12%] top-[36px] h-[2px] max-lg:hidden"
            style={{
              background: 'linear-gradient(90deg, transparent, #00e6a6, transparent)',
              boxShadow: '0 0 18px rgba(0, 230, 166, 0.26)',
            }}
          />
          {STEP_KEYS.map((step, i) => (
            <ScrollReveal key={i}>
              <article
                className="relative z-[1] min-h-[190px] p-[22px] rounded-3xl max-sm:min-h-auto"
                style={{
                  background: 'rgba(255, 255, 255, 0.045)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <div
                  className="grid place-items-center w-[38px] h-[38px] mb-[18px] rounded-full text-[#06110d] font-['Inter'] font-black"
                  style={{
                    background: '#00e6a6',
                    boxShadow: '0 0 24px rgba(0, 230, 166, 0.24)',
                  }}
                >
                  {step.num}
                </div>
                <p className="text-base font-bold leading-[1.75] text-[#cbd5e1]">
                  {t.qualification[step.textKey]}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
