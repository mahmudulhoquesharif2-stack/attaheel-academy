'use client'

import { useLanguageStore } from '@/lib/i18n'
import { ScrollReveal } from './scroll-reveal'

export function Narrative() {
  const { t } = useLanguageStore()

  return (
    <section className="py-24 max-sm:py-16 overflow-x-hidden" id="course">
      <div className="container">
        <ScrollReveal>
          <div
            className="grid grid-cols-[minmax(0,1fr)_minmax(330px,0.9fr)] gap-7 items-stretch p-[clamp(24px,5vw,46px)] rounded-[34px] max-lg:grid-cols-1 max-sm:p-5"
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 24px 80px rgba(0, 0, 0, 0.42)',
              backdropFilter: 'blur(22px)',
              WebkitBackdropFilter: 'blur(22px)',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <div>
              <span
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-extrabold tracking-wider uppercase"
                style={{
                  color: '#00e6a6',
                  background: 'rgba(0, 230, 166, 0.08)',
                  border: '1px solid rgba(0, 230, 166, 0.16)',
                }}
              >
                {t.narrative.badge}
              </span>
              <h2 className="max-w-[680px] mt-[18px] text-[clamp(30px,4vw,44px)] leading-[1.25] font-black">
                {t.narrative.title}
              </h2>
              <p className="mt-5 text-[#cbd5e1] text-lg leading-[1.8] max-sm:text-base">
                {t.narrative.paragraph1}
              </p>
              <p className="mt-5 text-[#cbd5e1] text-lg leading-[1.8] max-sm:text-base">
                {t.narrative.paragraph2}
              </p>
            </div>
            <aside
              className="grid place-items-center min-h-[360px] p-7 rounded-[28px] text-center max-sm:min-h-[280px] max-sm:p-5"
              style={{
                background: 'rgba(3, 7, 11, 0.36)',
                border: '1px solid rgba(0, 230, 166, 0.16)',
                boxShadow:
                  'inset 5px 5px 12px rgba(0, 0, 0, 0.55), inset -4px -4px 12px rgba(255, 255, 255, 0.035), 0 0 54px rgba(0, 230, 166, 0.08)',
              }}
            >
              <div>
                <div
                  className="arabic-text text-[clamp(38px,6vw,62px)] leading-[1.45] font-bold"
                  style={{ fontFamily: '"Noto Naskh Arabic", serif' }}
                  dir="rtl"
                >
                  النحو أبو العلوم والصرف أمها
                </div>
                <div className="mt-3.5 text-[#94a3b8] text-[15px] italic leading-[1.7] max-sm:text-sm">
                  {t.narrative.arabicQuoteMeaning}
                </div>
              </div>
            </aside>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
