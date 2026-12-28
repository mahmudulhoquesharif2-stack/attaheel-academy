'use client'

import { useLanguageStore } from '@/lib/i18n'
import { useAuthStore } from '@/lib/auth-store'

export function Faq({ onEnroll }: { onEnroll: () => void }) {
  const { locale } = useLanguageStore()
  const { isAuthenticated } = useAuthStore()
  const l = (bn: string, en: string, ar: string) => (locale === 'ar' ? ar : locale === 'en' ? en : bn)
  const items = [
    [l('আমি জেনারেল লাইনের, পারব?', 'I am from general education. Can I join?', 'هل يمكن لطلاب التعليم العام الالتحاق؟'),
     l('হ্যাঁ, জেনারেল শিক্ষার্থীদের জন্য আলাদা প্ল্যান আছে।', 'Yes, there is a separate plan for you.', 'نعم، توجد خطة خاصة.')],
    [l('আগে থেকে কী জানতে হবে?', 'What should I already know?', 'ما المطلوب قبل الالتحاق؟'),
     l('শুদ্ধভাবে কোরআন পড়া আর হাতে আরবি লেখা।', 'Reading the Quran correctly and writing Arabic by hand.', 'قراءة القرآن وكتابة العربية.')],
    [l('ফি কীভাবে দেব?', 'How do I pay?', 'كيف أدفع؟'),
     l('অ্যাকাউন্ট খুলে bKash-এ Send Money করুন, তারপর TrxID জমা দিন।', 'Create an account, Send Money on bKash, then submit the TrxID.', 'أنشئ حسابًا ثم أرسل المبلغ عبر bKash.')],
  ]

  return (
    <section className="container py-14">
      <h2 className="text-center text-3xl font-black mb-6">{l('সাধারণ প্রশ্ন', 'Questions', 'أسئلة شائعة')}</h2>
      <div className="max-w-2xl mx-auto space-y-4">
        {items.map(([q, a]) => (
          <article key={q} className="rounded-3xl px-5 py-4">
            <details>
              <summary className="font-bold cursor-pointer min-h-[32px]">{q}</summary>
              <p className="mt-2">{a}</p>
            </details>
          </article>
        ))}
      </div>
      {!isAuthenticated && (
        <button type="button" onClick={onEnroll}
          className="md:hidden fixed bottom-4 left-4 right-20 z-40 h-12 rounded-full font-black bg-[#00e6a6]">
          {l('ভর্তি হন', 'Join now', 'سجل الآن')}
        </button>
      )}
    </section>
  )
}
