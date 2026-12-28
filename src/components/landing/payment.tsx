'use client'

import { useState } from 'react'
import { useLanguageStore } from '@/lib/i18n'

const NUMBER = '01310787139'

export function Payment() {
  const { locale } = useLanguageStore()
  const [copied, setCopied] = useState(false)
  const l = (bn: string, en: string, ar: string) => (locale === 'ar' ? ar : locale === 'en' ? en : bn)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(NUMBER)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // The number can still be selected by hand
    }
  }

  const steps = [
    l('অ্যাকাউন্ট খুলুন', 'Create an account', 'أنشئ حسابًا'),
    l('bKash-এ Send Money করুন', 'Send Money on bKash', 'أرسل المبلغ عبر bKash'),
    l('TrxID জমা দিন', 'Submit the TrxID', 'أرسل رقم المعاملة'),
  ]

  return (
    <section className="container pb-20" id="payment">
      <div className="pay-card">
        <div>
          <h2 className="text-2xl font-black mb-5">{l('ভর্তি হবেন যেভাবে', 'How to join', 'طريقة التسجيل')}</h2>
          <ol className="space-y-4">
            {steps.map((step, i) => (
              <li key={step} className="flex items-center gap-3 font-bold">
                <span className="pay-num">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
        <div className="pay-box">
          <div className="pay-label">{l('বিকাশ (পার্সোনাল)', 'bKash (Personal)', 'bKash')}</div>
          <div className="pay-number">{NUMBER}</div>
          <button type="button" onClick={copy} className="pay-copy">
            {copied ? l('কপি হয়েছে ✓', 'Copied ✓', 'تم النسخ ✓') : l('নম্বর কপি করুন', 'Copy number', 'انسخ الرقم')}
          </button>
          <div className="pay-links">
            <a href="https://wa.me/8801310787139" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href="https://www.facebook.com/AtTaheelAcademy" target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>
        </div>
      </div>
    </section>
  )
}
