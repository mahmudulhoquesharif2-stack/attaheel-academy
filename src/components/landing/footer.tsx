'use client'

import { useLanguageStore } from '@/lib/i18n'

export function Footer() {
  const { t } = useLanguageStore()

  return (
    <footer
      className="mt-auto overflow-x-hidden"
      style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        background: 'rgba(255, 255, 255, 0.035)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      }}
    >
      <div className="container grid grid-cols-[1.4fr_repeat(4,1fr)] gap-7 pt-[54px] pb-[38px] max-lg:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-5 max-sm:pt-8 max-sm:pb-6">
        <div>
          <h3 className="mb-3.5 text-white text-lg font-black">At Taheel Academy</h3>
          <p className="text-[#94a3b8] text-[15px] leading-[1.8] font-semibold">
            {t.footer.brandDesc}
          </p>
        </div>
        <div>
          <h3 className="mb-3.5 text-white text-lg font-black">{t.footer.academy}</h3>
          <a href="#home" className="block text-[#94a3b8] text-[15px] leading-[1.8] font-semibold hover:text-[#38bdf8] transition-colors">
            {t.footer.about}
          </a>
          <a href="#course" className="block text-[#94a3b8] text-[15px] leading-[1.8] font-semibold hover:text-[#38bdf8] transition-colors">
            {t.footer.mission}
          </a>
          <a href="#schedule" className="block text-[#94a3b8] text-[15px] leading-[1.8] font-semibold hover:text-[#38bdf8] transition-colors">
            {t.footer.vision}
          </a>
        </div>
        <div>
          <h3 className="mb-3.5 text-white text-lg font-black">{t.footer.courses}</h3>
          <a href="#course" className="block text-[#94a3b8] text-[15px] leading-[1.8] font-semibold hover:text-[#38bdf8] transition-colors">
            {t.footer.allCourses}
          </a>
          <a href="#course" className="block text-[#94a3b8] text-[15px] leading-[1.8] font-semibold hover:text-[#38bdf8] transition-colors">
            {t.footer.arabicGrammar}
          </a>
          <a href="#pricing" className="block text-[#94a3b8] text-[15px] leading-[1.8] font-semibold hover:text-[#38bdf8] transition-colors">
            {t.footer.advancedStudies}
          </a>
        </div>
        <div>
          <h3 className="mb-3.5 text-white text-lg font-black">{t.footer.contact}</h3>
          <a
            href="https://wa.me/8801310787139"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-[#94a3b8] text-[15px] leading-[1.8] font-semibold hover:text-[#38bdf8] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="https://www.facebook.com/AtTaheelAcademy"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-[#94a3b8] text-[15px] leading-[1.8] font-semibold hover:text-[#38bdf8] transition-colors"
          >
            Facebook
          </a>
          <a href="#payment" className="block text-[#94a3b8] text-[15px] leading-[1.8] font-semibold hover:text-[#38bdf8] transition-colors">
            {t.footer.support}
          </a>
        </div>
        <div>
          <h3 className="mb-3.5 text-white text-lg font-black">{t.footer.legal}</h3>
          <a href="#payment" className="block text-[#94a3b8] text-[15px] leading-[1.8] font-semibold hover:text-[#38bdf8] transition-colors">
            {t.footer.privacyPolicy}
          </a>
          <a href="#payment" className="block text-[#94a3b8] text-[15px] leading-[1.8] font-semibold hover:text-[#38bdf8] transition-colors">
            {t.footer.terms}
          </a>
          <a href="#payment" className="block text-[#94a3b8] text-[15px] leading-[1.8] font-semibold hover:text-[#38bdf8] transition-colors">
            {t.footer.refundPolicy}
          </a>
        </div>
      </div>
      <div
        className="py-[18px] pb-7 text-center font-['Inter'] text-sm font-bold"
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          color: '#64748b',
        }}
      >
        {t.footer.copyright}
      </div>
    </footer>
  )
}
