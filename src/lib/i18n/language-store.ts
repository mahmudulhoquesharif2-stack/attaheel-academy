'use client'

import { create } from 'zustand'
import { type Locale, translations, FALLBACK_LOCALE, rtlLocales } from './translations'

interface LanguageState {
  locale: Locale
  isRTL: boolean
  setLocale: (locale: Locale) => void
  t: typeof translations[Locale]
}

function getStoredLocale(): Locale {
  if (typeof window === 'undefined') return FALLBACK_LOCALE
  const stored = localStorage.getItem('attaheel-locale')
  if (stored && (stored === 'en' || stored === 'bn' || stored === 'ar')) {
    return stored as Locale
  }
  return FALLBACK_LOCALE
}

function isRTL(locale: Locale): boolean {
  return rtlLocales.includes(locale)
}

export const useLanguageStore = create<LanguageState>((set) => ({
  locale: FALLBACK_LOCALE,
  isRTL: false,
  t: translations[FALLBACK_LOCALE],

  setLocale: (locale: Locale) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('attaheel-locale', locale)
      document.documentElement.lang = locale
      document.documentElement.dir = isRTL(locale) ? 'rtl' : 'ltr'
    }
    set({
      locale,
      isRTL: isRTL(locale),
      t: translations[locale],
    })
  },
}))

// Initialize from localStorage on client
export function initLocale() {
  if (typeof window === 'undefined') return
  const locale = getStoredLocale()
  const rtl = isRTL(locale)

  document.documentElement.lang = locale
  document.documentElement.dir = rtl ? 'rtl' : 'ltr'

  useLanguageStore.setState({
    locale,
    isRTL: rtl,
    t: translations[locale],
  })
}

// Helper hook to get translation function
export function useT() {
  const { t } = useLanguageStore()
  return t
}
