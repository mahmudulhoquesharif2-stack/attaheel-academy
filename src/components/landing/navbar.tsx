'use client'

import { useState, useEffect } from 'react'
import { ScrollReveal } from './scroll-reveal'
import { useLanguageStore } from '@/lib/i18n'
import { useAuthStore } from '@/lib/auth-store'
import type { Locale } from '@/lib/i18n'

const NAV_LINKS_CONFIG = {
  en: [
    { href: '#course', label: 'Course' },
    { href: '#instructor', label: 'Instructor' },
    { href: '#pricing', label: 'Fees' },
    { href: '#payment', label: 'Payment' },
  ],
  bn: [
    { href: '#course', label: 'কোর্স' },
    { href: '#instructor', label: 'ইন্সট্রাক্টর' },
    { href: '#pricing', label: 'ফি' },
    { href: '#payment', label: 'পেমেন্ট' },
  ],
  ar: [
    { href: '#course', label: 'الدورة' },
    { href: '#instructor', label: 'المعلم' },
    { href: '#pricing', label: 'الرسوم' },
    { href: '#payment', label: 'الدفع' },
  ],
}

const LANGUAGES: { code: Locale; label: string }[] = [
  { code: 'ar', label: 'AR' },
  { code: 'en', label: 'EN' },
  { code: 'bn', label: 'BN' },
]

export function Navbar({ onEnroll, onLogin }: { onEnroll?: () => void; onLogin?: () => void }) {
  const { isAuthenticated } = useAuthStore()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('course')
  const [scrolled, setScrolled] = useState(false)
  const { locale, setLocale, t } = useLanguageStore()

  const NAV_LINKS = NAV_LINKS_CONFIG[locale] || NAV_LINKS_CONFIG.bn

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12)

      const sections = ['payment', 'schedule', 'pricing', 'course', 'instructor']
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleLangChange = (code: Locale) => {
    setLocale(code)
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 pt-[18px] max-sm:pt-[10px]">
        <nav
          className="w-[min(100%,1140px)] h-[72px] mx-auto flex items-center justify-between gap-3 sm:gap-5 px-[14px_8px_14px_18px] sm:px-[18px_10px_18px_24px] rounded-full max-sm:h-14 max-sm:px-3"
          style={{
            background: 'rgba(255, 255, 255, 0.07)',
            border: '1px solid rgba(255, 255, 255, 0.13)',
            boxShadow: '0 18px 60px rgba(0, 0, 0, 0.38)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
          }}
          aria-label="Primary navigation"
        >
          <a
            href="#home"
            className="inline-flex items-center gap-2 sm:gap-2.5 text-[#00e6a6] font-['Inter',_'Hind_Siliguri',_sans-serif] text-lg font-black tracking-[1.8px] max-sm:text-[15px] max-sm:tracking-[1px] shrink-0"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <img
              src="/logo.png"
              alt="At Taheel Academy logo"
              className="w-[46px] h-[46px] rounded-full object-cover max-sm:w-[38px] max-sm:h-[38px]"
              style={{
                boxShadow:
                  '0 0 24px rgba(251, 191, 36, 0.18), 0 0 20px rgba(0, 230, 166, 0.12)',
              }}
            />
            <span className="leading-none">{t.nav.brand}</span>
          </a>

          <ul className="flex items-center gap-1.5 list-none m-0 p-0 max-lg:hidden">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.href)
                  }}
                  className={`relative inline-flex items-center min-h-[42px] px-3.5 rounded-full text-[15px] font-bold transition-colors duration-250 ${
                    activeSection === link.href.replace('#', '')
                      ? 'text-[#00e6a6]'
                      : 'text-[#94a3b8] hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {link.label}
                  {activeSection === link.href.replace('#', '') && (
                    <span
                      className="absolute left-1/2 bottom-0.5 w-[22px] h-[3px] rounded-full -translate-x-1/2"
                      style={{
                        background: '#00e6a6',
                        boxShadow: '0 0 20px #00e6a6',
                      }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div
            className={`inline-flex items-center gap-[5px] sm:gap-[7px] p-1 sm:p-1.5 rounded-full transition-all duration-220 max-lg:fixed max-lg:top-[78px] max-lg:left-[14px] max-sm:top-[62px] max-lg:z-60 ${
              (scrolled || mobileOpen) ? 'opacity-0 invisible -translate-y-2 pointer-events-none' : ''
            }`}
            style={{
              background: 'rgba(9, 13, 19, 0.78)',
              border: '1px solid rgba(255, 255, 255, 0.13)',
              boxShadow: '0 14px 38px rgba(0, 0, 0, 0.32)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
            }}
            role="group"
            aria-label="Choose language"
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleLangChange(lang.code)}
                className={`w-[36px] h-[36px] sm:w-[42px] sm:h-[42px] p-0 border-0 rounded-full font-['Inter',_'Hind_Siliguri',_sans-serif] text-xs font-black cursor-pointer transition-all duration-220 ${
                  locale === lang.code
                    ? 'text-[#06110d] bg-[#00e6a6]'
                    : 'text-[#cbd5e1] bg-white/[0.06] hover:text-[#06110d] hover:bg-[#00e6a6]'
                }`}
                style={
                  locale === lang.code
                    ? { boxShadow: '0 0 22px rgba(0, 230, 166, 0.18)' }
                    : {}
                }
                aria-label={lang.code === 'ar' ? 'Arabic' : lang.code === 'en' ? 'English' : 'Bangla'}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {!isAuthenticated && (
            <button type="button" onClick={onLogin} className="shrink-0 ml-auto lg:ml-0 px-3 min-h-[42px] text-sm font-bold">
              {locale === 'ar' ? 'دخول' : locale === 'en' ? 'Log in' : 'লগইন'}
            </button>
          )}

          <a
            href="#payment"
            onClick={(e) => {
              e.preventDefault()
              onEnroll?.()
            }}
            className="hidden lg:inline-flex items-center justify-center min-h-[46px] px-[22px] border-0 rounded-full text-[#07110d] font-bold cursor-pointer whitespace-nowrap transition-transform duration-220 hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(180deg, #00e6a6, #00c98f)',
              boxShadow: '0 0 28px rgba(0, 230, 166, 0.18)',
            }}
          >
            {t.nav.enroll}
          </a>

          <button
            type="button"
            className="hidden max-lg:inline-flex items-center justify-center w-[42px] min-h-[42px] border rounded-full text-white text-2xl cursor-pointer transition-transform duration-220 hover:-translate-y-0.5"
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              borderColor: 'rgba(255, 255, 255, 0.12)',
            }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Open navigation"
          >
            ☰
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          className="fixed z-45 p-[18px] rounded-[28px] max-lg:block top-[106px] max-sm:top-[90px] left-3 right-3"
          style={{
            background: 'rgba(9, 13, 19, 0.96)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 24px 80px rgba(0, 0, 0, 0.42)',
            backdropFilter: 'blur(22px)',
            WebkitBackdropFilter: 'blur(22px)',
          }}
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                handleNavClick(link.href)
              }}
              className={`flex items-center min-h-[52px] px-4 rounded-2xl text-lg font-extrabold ${
                i === 0
                  ? 'text-[#00e6a6] bg-[rgba(0,230,166,0.08)]'
                  : 'text-[#cbd5e1] hover:text-[#00e6a6] hover:bg-[rgba(0,230,166,0.08)]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </>
  )
}
