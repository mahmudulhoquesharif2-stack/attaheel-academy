'use client'

import { useState } from 'react'
import { useLanguageStore } from '@/lib/i18n'
import { ScrollReveal } from './scroll-reveal'

export function Payment() {
  const { t } = useLanguageStore()
  const [copied, setCopied] = useState<string | null>(null)

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(value)
      setTimeout(() => setCopied(null), 1200)
    } catch {
      // fallback
      const textArea = document.createElement('textarea')
      textArea.value = value
      textArea.setAttribute('readonly', '')
      textArea.style.position = 'fixed'
      textArea.style.opacity = '0'
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      textArea.remove()
      setCopied(value)
      setTimeout(() => setCopied(null), 1200)
    }
  }

  return (
    <section className="container grid grid-cols-[0.82fr_1.18fr] gap-7 items-stretch pb-24 max-lg:grid-cols-1 max-sm:grid-cols-1 overflow-x-hidden" id="payment">
      {/* Contact panel */}
      <ScrollReveal>
        <article
          className="p-[30px] rounded-[34px] max-sm:p-5"
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 24px 80px rgba(0, 0, 0, 0.42)',
            backdropFilter: 'blur(22px)',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <span
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-extrabold tracking-wider uppercase"
            style={{
              color: '#00e6a6',
              background: 'rgba(0, 230, 166, 0.08)',
              border: '1px solid rgba(0, 230, 166, 0.16)',
            }}
          >
            {t.payment.badgeContact}
          </span>
          <h2 className="mt-3 text-[30px] leading-[1.25] font-black max-sm:text-2xl">
            {t.payment.contactTitle}
          </h2>
          <a
            href="https://wa.me/8801310787139"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 min-h-[62px] mt-3.5 px-[18px] rounded-[18px] font-extrabold transition-transform duration-220 hover:-translate-y-1 max-sm:min-h-[52px]"
            style={{
              color: '#06110d',
              background: 'linear-gradient(180deg, #00e6a6, #00c98f)',
              border: '1px solid transparent',
            }}
          >
            <span>{t.payment.whatsapp}</span>
            <span className="max-sm:text-sm">{t.payment.whatsappNumber}</span>
          </a>
          <a
            href="https://www.facebook.com/AtTaheelAcademy"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 min-h-[62px] mt-3.5 px-[18px] rounded-[18px] text-white font-extrabold transition-transform duration-220 hover:-translate-y-1 max-sm:min-h-[52px]"
            style={{
              background: 'rgba(255, 255, 255, 0.055)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <span>{t.payment.facebook}</span>
            <span className="max-sm:text-sm">{t.payment.facebookDesc}</span>
          </a>
        </article>
      </ScrollReveal>

      {/* Secure panel */}
      <ScrollReveal>
        <article
          className="p-[30px] rounded-[34px] max-sm:p-5"
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 24px 80px rgba(0, 0, 0, 0.42)',
            backdropFilter: 'blur(22px)',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <span
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-extrabold tracking-wider uppercase"
            style={{
              color: '#00e6a6',
              background: 'rgba(0, 230, 166, 0.08)',
              border: '1px solid rgba(0, 230, 166, 0.16)',
            }}
          >
            {t.payment.badgeSecure}
          </span>
          <h2 className="mt-3 text-[30px] leading-[1.25] font-black max-sm:text-2xl">
            {t.payment.secureTitle}
          </h2>
          <div
            className="inline-flex items-center gap-2 my-4 px-3 py-2 rounded-full text-[#00e6a6] text-sm font-extrabold"
            style={{
              background: 'rgba(0, 230, 166, 0.08)',
              border: '1px solid rgba(0, 230, 166, 0.16)',
            }}
          >
            ✓ {t.payment.verifiedNumbers}
          </div>

          {/* Payment field 1 */}
          <div
            className="grid grid-cols-[1fr_auto] gap-3.5 items-center mt-4 p-4 rounded-[22px] max-sm:grid-cols-1"
            style={{
              background: 'rgba(4, 8, 13, 0.5)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow:
                'inset 5px 5px 12px rgba(0, 0, 0, 0.55), inset -4px -4px 12px rgba(255, 255, 255, 0.035)',
            }}
          >
            <div>
              <strong className="block text-white font-['Inter'] text-[28px] leading-[1.1] max-sm:text-2xl">
                01837772215
              </strong>
              <span className="text-[#94a3b8] text-sm font-bold">{t.payment.personal}</span>
            </div>
            <div className="flex gap-2 max-sm:w-full">
              <button
                type="button"
                onClick={() => handleCopy('01837772215')}
                className="inline-grid place-items-center min-w-[52px] min-h-[44px] h-[42px] border-0 rounded-[14px] text-[#06110d] bg-[#fbbf24] font-['Inter'] text-xs font-black cursor-pointer max-sm:flex-1"
              >
                {copied === '01837772215' ? t.common.copied : t.common.copy}
              </button>
              <a
                href="https://wa.me/8801837772215"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-grid place-items-center min-w-[52px] h-[42px] border-0 rounded-[14px] text-[#06110d] bg-[#00e6a6] font-['Inter'] text-xs font-black max-sm:flex-1"
              >
                WA
              </a>
              <a
                href="tel:01837772215"
                className="inline-grid place-items-center min-w-[52px] h-[42px] border-0 rounded-[14px] text-[#06110d] bg-[#00e6a6] font-['Inter'] text-xs font-black max-sm:flex-1"
              >
                Call
              </a>
            </div>
          </div>

          {/* Payment field 2 */}
          <div
            className="grid grid-cols-[1fr_auto] gap-3.5 items-center mt-4 p-4 rounded-[22px] max-sm:grid-cols-1"
            style={{
              background: 'rgba(4, 8, 13, 0.5)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow:
                'inset 5px 5px 12px rgba(0, 0, 0, 0.55), inset -4px -4px 12px rgba(255, 255, 255, 0.035)',
            }}
          >
            <div>
              <strong className="block text-white font-['Inter'] text-[28px] leading-[1.1] max-sm:text-2xl">
                01310787139
              </strong>
              <span className="text-[#94a3b8] text-sm font-bold">{t.payment.personal}</span>
            </div>
            <div className="flex gap-2 max-sm:w-full">
              <button
                type="button"
                onClick={() => handleCopy('01310787139')}
                className="inline-grid place-items-center min-w-[52px] min-h-[44px] h-[42px] border-0 rounded-[14px] text-[#06110d] bg-[#fbbf24] font-['Inter'] text-xs font-black cursor-pointer max-sm:flex-1"
              >
                {copied === '01310787139' ? t.common.copied : t.common.copy}
              </button>
              <a
                href="https://wa.me/8801310787139"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-grid place-items-center min-w-[52px] h-[42px] border-0 rounded-[14px] text-[#06110d] bg-[#00e6a6] font-['Inter'] text-xs font-black max-sm:flex-1"
              >
                WA
              </a>
              <a
                href="tel:01310787139"
                className="inline-grid place-items-center min-w-[52px] h-[42px] border-0 rounded-[14px] text-[#06110d] bg-[#00e6a6] font-['Inter'] text-xs font-black max-sm:flex-1"
              >
                Call
              </a>
            </div>
          </div>

          <div className="mt-[18px] text-[#fbbf24] text-center text-2xl font-black">
            {t.payment.sendMoney}
          </div>
        </article>
      </ScrollReveal>
    </section>
  )
}
