'use client'

import { useLanguageStore } from '@/lib/i18n'
import { ScrollReveal } from './scroll-reveal'

export function Features() {
  const { t } = useLanguageStore()

  return (
    <section className="py-24 max-sm:py-16 overflow-x-hidden" id="features">
      <div className="container">
        <ScrollReveal>
          <div className="max-w-[830px] mx-auto text-center">
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-extrabold tracking-wider uppercase"
              style={{
                color: '#00e6a6',
                background: 'rgba(0, 230, 166, 0.08)',
                border: '1px solid rgba(0, 230, 166, 0.16)',
              }}
            >
              {t.features.badge}
            </span>
            <h2 className="mt-[18px] text-[clamp(34px,5vw,48px)] leading-[1.2] font-black">
              {t.features.title}
            </h2>
            <p className="max-w-[720px] mx-auto mt-4 text-[#cbd5e1] text-lg leading-[1.8] max-sm:text-base">
              {t.features.description}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
