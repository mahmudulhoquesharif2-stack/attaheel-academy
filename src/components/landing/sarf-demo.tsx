'use client'

import { useState } from 'react'
import { useLanguageStore } from '@/lib/i18n'

const FORMS = [
  { ar: 'كَتَبَ', wazn: 'فَعَلَ', bn: 'সে লিখল', en: 'he wrote' },
  { ar: 'يَكْتُبُ', wazn: 'يَفْعُلُ', bn: 'সে লেখে', en: 'he writes' },
  { ar: 'اُكْتُبْ', wazn: 'اُفْعُلْ', bn: 'তুমি লেখো', en: 'write!' },
  { ar: 'كَاتِبٌ', wazn: 'فَاعِلٌ', bn: 'লেখক', en: 'writer' },
  { ar: 'مَكْتُوبٌ', wazn: 'مَفْعُولٌ', bn: 'লিখিত', en: 'written' },
]

export function SarfDemo() {
  const { locale } = useLanguageStore()
  const [i, setI] = useState(0)
  const l = (bn: string, en: string, ar: string) => (locale === 'ar' ? ar : locale === 'en' ? en : bn)
  const f = FORMS[i]
  const steps = [
    l('৫টি ধাপে কোর্স', 'Five levels', 'خمسة مستويات'),
    l('প্রতি ধাপ শেষে পরীক্ষা', 'An exam after each level', 'امتحان بعد كل مستوى'),
    l('কোরআনের আয়াত দিয়ে অনুশীলন', 'Practice with Quranic verses', 'تدريب على آيات القرآن'),
  ]

  return (
    <section className="container py-14" id="course">
      <h2 className="text-center text-3xl font-black mb-2">{l('এক মূল, অনেক শব্দ', 'One root, many words', 'أصل واحد وكلمات كثيرة')}</h2>
      <p className="text-center mb-6">{l('একটা শব্দে চাপ দিয়ে দেখুন', 'Tap a word', 'اضغط على كلمة')}</p>
      <article className="max-w-2xl mx-auto rounded-[28px] p-6 text-center">
        <div className="flex flex-wrap justify-center gap-3" dir="rtl">
          {FORMS.map((form, n) => (
            <button key={form.ar} type="button" onClick={() => setI(n)} aria-pressed={n === i}
              className={'arabic-text text-2xl px-4 py-2 rounded-2xl border border-[#6d5ae6]/30 ' + (n === i ? 'bg-[#00e6a6]' : '')}
              style={n === i ? { color: '#fff' } : undefined}>
              {form.ar}
            </button>
          ))}
        </div>
        <div className="arabic-text text-6xl mt-6">{f.ar}</div>
        <div className="text-xl font-black mt-2">{locale === 'en' ? f.en : f.bn}</div>
        <div className="mt-1">{l('ছাঁচ', 'Pattern', 'الوزن')}: <span className="arabic-text text-2xl">{f.wazn}</span></div>
      </article>
      <div className="grid md:grid-cols-3 gap-5 mt-10">
        {steps.map((step) => (
          <article key={step} className="rounded-3xl p-5 text-center font-bold">{step}</article>
        ))}
      </div>
    </section>
  )
}
