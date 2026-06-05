'use client'

import { useLanguageStore } from '@/lib/i18n'
import { useAuthStore } from '@/lib/auth-store'
import { ScrollReveal } from './scroll-reveal'

interface HeroProps {
  onEnrollClick?: () => void
}

export function Hero({ onEnrollClick }: HeroProps) {
  const { t } = useLanguageStore()
  const { isAuthenticated } = useAuthStore()

  return (
    <section className="container min-h-[85vh] grid grid-cols-[minmax(0,1.12fr)_minmax(360px,0.88fr)] grid-rows-[auto_auto] items-center gap-[42px] pt-[122px] pb-[70px] max-lg:grid-cols-1 max-lg:grid-rows-[auto_auto_auto] max-lg:pt-[142px] max-sm:flex max-sm:flex-col max-sm:items-stretch max-sm:pt-[116px] max-sm:pb-14 overflow-x-hidden" id="home">
      <div className="contents max-sm:flex max-sm:flex-col">
        <div className="col-start-1 row-start-1 self-end max-lg:col-start-1 max-lg:row-start-1 max-sm:order-1 max-sm:w-full">
          <ScrollReveal>
            <h1 className="max-w-[850px] mt-5 text-[clamp(44px,7vw,72px)] leading-[1.15] font-black max-sm:text-[40px]">
              {t.hero.title}{' '}
              <span className="gradient-text">{t.hero.gradientText}</span>
            </h1>
          </ScrollReveal>
        </div>
        <div className="col-start-1 row-start-2 self-start max-lg:col-start-1 max-lg:row-start-3 max-lg:w-full max-sm:order-3 max-sm:w-full">
          <ScrollReveal>
            <p className="max-w-[620px] mt-6 text-[#cbd5e1] text-lg leading-[1.8] max-sm:text-base">
              {t.hero.description}
            </p>
            <div className="flex flex-wrap gap-3.5 mt-8 max-sm:w-full">
              <a
                href={isAuthenticated ? '#payment' : undefined}
                onClick={(e) => {
                  if (!isAuthenticated) {
                    e.preventDefault()
                    onEnrollClick?.()
                  }
                }}
                className="inline-flex items-center justify-center min-h-[54px] px-7 rounded-full text-[15px] font-black cursor-pointer whitespace-nowrap transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(255,255,255,0.15)] max-sm:w-full max-sm:min-h-[48px]"
                style={{
                  color: '#0a0f18',
                  background: 'rgba(255, 255, 255, 0.88)',
                  border: '1px solid rgba(255, 255, 255, 0.45)',
                  boxShadow: '0 4px 24px rgba(0, 0, 0, 0.18), 0 1px 4px rgba(255, 255, 255, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
              >
                {t.hero.enrollNow}
              </a>
              <a
                href="#schedule"
                className="inline-flex items-center justify-center min-h-[54px] px-7 rounded-full text-[17px] font-black cursor-pointer whitespace-nowrap transition-transform duration-220 hover:-translate-y-0.5 max-sm:w-full max-sm:min-h-[48px]"
                style={{
                  color: '#ffffff',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                }}
              >
                {t.hero.freeClass}
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div
        className="relative col-start-2 row-span-2 min-h-[670px] grid place-items-center max-lg:col-start-1 max-lg:row-start-2 max-lg:min-h-[560px] max-sm:order-2 max-sm:min-h-[470px] max-sm:align-content-start"
        id="instructor"
      >
        <ScrollReveal>
          <div className="relative grid place-items-center w-[min(100%,520px)] aspect-square rounded-full max-sm:w-[min(100%,390px)]"
            style={{
              background: 'radial-gradient(circle at center, rgba(0, 230, 166, 0.14), transparent 58%), rgba(255, 255, 255, 0.045)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              boxShadow: '0 0 90px rgba(0, 230, 166, 0.12), 0 24px 80px rgba(0, 0, 0, 0.42)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
          >
            {/* Inner ring */}
            <div
              className="absolute inset-[34px] rounded-full"
              style={{
                border: '1px solid rgba(0, 230, 166, 0.16)',
                boxShadow: 'inset 0 0 40px rgba(0, 230, 166, 0.08)',
              }}
            />
            {/* Outer glow */}
            <div
              className="absolute rounded-full -inset-[34px] -z-[1]"
              style={{
                background: 'radial-gradient(circle, rgba(0, 230, 166, 0.2), transparent 62%)',
                filter: 'blur(34px)',
              }}
            />
            <img
              src="/instructor.jpg"
              alt={t.hero.instructorName}
              className="relative z-[2] w-[min(76%,385px)] h-[530px] object-cover object-top max-sm:h-[410px]"
              style={{
                filter: 'saturate(1.06) contrast(1.06)',
                maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)',
              }}
            />
            <div
              className="absolute z-[5] left-1/2 -translate-x-1/2 w-[min(75%,310px)] py-3.5 px-[18px] rounded-[20px] text-center max-sm:w-[min(78%,292px)] max-sm:py-3 max-sm:px-3.5 max-sm:rounded-[18px]"
              style={{
                bottom: 'calc(6% - 5px)',
                background: 'rgba(9, 13, 19, 0.58)',
                border: '1px solid rgba(0, 230, 166, 0.28)',
                boxShadow: '0 18px 48px rgba(0, 0, 0, 0.4), 0 0 26px rgba(0, 230, 166, 0.08)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
              }}
            >
              <h3><strong className="block text-white text-[17px] leading-[1.35] font-black max-sm:text-[15px]">{t.hero.instructorName}</strong></h3>
              <span className="block mt-[3px] text-[#00e6a6] text-sm leading-[1.35] font-extrabold max-sm:text-[13px]">{t.hero.instructorTitle1}</span>
              <span className="block mt-[3px] text-[#00e6a6] text-sm leading-[1.35] font-extrabold max-sm:text-[13px]">{t.hero.instructorTitle2}</span>
              <span className="block mt-[3px] text-[#00e6a6] text-sm leading-[1.35] font-extrabold max-sm:text-[13px]">{t.hero.instructorTitle3}</span>
            </div>
          </div>


        </ScrollReveal>
      </div>
    </section>
  )
}
