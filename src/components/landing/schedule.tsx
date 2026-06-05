'use client'

import { useLanguageStore } from '@/lib/i18n'
import { ScrollReveal } from './scroll-reveal'

const ROADMAP_KEYS = [
  { num: '1', titleKey: 'freeClass', dateKey: 'freeClassDate' },
  { num: '2', titleKey: 'admissionEnd', dateKey: 'admissionEndDate' },
  { num: '3', titleKey: 'classStart', dateKey: 'classStartDate' },
] as const

const WIDGET_KEYS = [
  { icon: 'D', titleKey: 'classSchedule', descKey: 'classScheduleDesc' },
  { icon: 'T', titleKey: 'classTime', descKey: 'classTimeDesc' },
  { icon: '2H', titleKey: 'classDuration', descKey: 'classDurationDesc' },
] as const

export function Schedule() {
  const { t } = useLanguageStore()

  return (
    <section className="py-24 max-sm:py-16 overflow-x-hidden" id="schedule">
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
              {t.schedule.badge}
            </span>
            <h2 className="mt-[18px] text-[clamp(34px,5vw,48px)] leading-[1.2] font-black">
              {t.schedule.title}
            </h2>
          </div>
        </ScrollReveal>

        {/* Roadmap */}
        <div className="relative grid grid-cols-3 gap-5 mb-[34px] max-lg:grid-cols-1">
          {/* Connecting line - desktop only */}
          <div
            className="absolute left-[15%] right-[15%] top-[54px] h-[3px] rounded-full max-lg:hidden"
            style={{
              background: 'linear-gradient(90deg, #00e6a6, #38bdf8, #fbbf24)',
              boxShadow: '0 0 28px rgba(0, 230, 166, 0.22)',
            }}
          />
          {ROADMAP_KEYS.map((step, i) => (
            <ScrollReveal key={i}>
              <article
                className="relative z-[1] p-[26px] rounded-[26px] text-center max-sm:p-5"
                style={{
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 24px 80px rgba(0, 0, 0, 0.42)',
                  backdropFilter: 'blur(22px)',
                  overflow: 'hidden',
                }}
              >
                <div
                  className="grid place-items-center w-[58px] h-[58px] mx-auto mb-[18px] rounded-full text-[#06110d] font-['Inter'] font-black"
                  style={{
                    background: '#00e6a6',
                    boxShadow: '0 0 30px rgba(0, 230, 166, 0.26)',
                  }}
                >
                  {step.num}
                </div>
                <h3 className="text-[22px] font-extrabold">{t.schedule[step.titleKey]}</h3>
                <p className="mt-1.5 font-extrabold text-[#fbbf24]">{t.schedule[step.dateKey]}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Schedule console */}
        <ScrollReveal>
          <div
            className="grid grid-cols-3 gap-[18px] p-[22px] rounded-[30px] max-lg:grid-cols-1 max-sm:p-4 max-sm:gap-3"
            style={{
              background: 'rgba(4, 8, 13, 0.58)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow:
                'inset 5px 5px 12px rgba(0, 0, 0, 0.55), inset -4px -4px 12px rgba(255, 255, 255, 0.035)',
            }}
          >
            {WIDGET_KEYS.map((w, i) => (
              <article
                key={i}
                className="p-[22px] rounded-[22px] max-sm:p-4"
                style={{
                  background: 'rgba(255, 255, 255, 0.055)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <div
                  className="grid place-items-center w-[42px] h-[42px] mb-[15px] rounded-[14px] text-[#00e6a6] font-['Inter'] font-black"
                  style={{
                    background: 'rgba(0, 230, 166, 0.08)',
                  }}
                >
                  {w.icon}
                </div>
                <strong className="block mb-2 text-[19px] max-sm:text-base">{t.schedule[w.titleKey]}</strong>
                <p className="text-[#cbd5e1] font-bold leading-[1.8] max-sm:text-sm">{t.schedule[w.descKey]}</p>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
