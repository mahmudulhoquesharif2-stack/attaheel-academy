'use client'

import { useEffect, useState } from 'react'
import { useAuthStore } from '@/lib/auth-store'
import { useLanguageStore } from '@/lib/i18n'
import { PendingPage } from './pending-page'

type Plan = 'madrasha' | 'general'

export function CourseCards() {
  const { user, token } = useAuthStore()

  useEffect(() => {
    if (!token || user?.paymentStatus !== 'pending') return
    const check = async () => {
      if (document.hidden) return
      const res = await fetch('/api/auth/me?silent', { headers: { Authorization: 'Bearer ' + token } })
      if (!res.ok) return
      const data = await res.json()
      if (data.user.paymentStatus !== 'pending') window.location.reload()
    }
    check()
    const id = setInterval(check, 30000)
    return () => clearInterval(id)
  }, [token, user?.paymentStatus])
  const { locale } = useLanguageStore()
  const [plan, setPlan] = useState<Plan | null>(null)
  const l = (bn: string, en: string, ar: string) => (locale === 'ar' ? ar : locale === 'en' ? en : bn)

  if (!user || user.paymentStatus === 'approved') return null
  const pending = user.paymentStatus === 'pending'

  const courses: { id: Plan; name: string; fee: string; time: string }[] = [
    { id: 'madrasha', name: l('সরফ: মাদরাসা ব্যাকগ্রাউন্ড', 'Sarf: Madrasha', 'الصرف: المدارس الدينية'), fee: '৳3,900', time: l('৪-৫ মাস', '4-5 months', '٤-٥ أشهر') },
    { id: 'general', name: l('সরফ: জেনারেল ব্যাকগ্রাউন্ড', 'Sarf: General', 'الصرف: التعليم العام'), fee: '৳5,300', time: l('৬-৭ মাস', '6-7 months', '٦-٧ أشهر') },
  ]

  return (
    <div className="max-w-4xl mx-auto mb-8">
      <h2 className="text-xl font-black mb-4">{l('আপনার কোর্স বেছে নিন', 'Choose your course', 'اختر دورتك')}</h2>
      {pending && (
        <p className="mb-4 font-bold text-[#fbbf24]">{l('পেমেন্ট যাচাই হচ্ছে।', 'Your payment is being checked.', 'جار التحقق من الدفع.')}</p>
      )}
      <div className="grid sm:grid-cols-2 gap-5">
        {courses.map((c) => (
          <div key={c.id} className="glass rounded-3xl p-5">
            <h3 className="font-black">{c.name}</h3>
            <div className="text-3xl font-black mt-2">{c.fee}</div>
            <p className="mb-4">{c.time} • {l('লাইভ ক্লাস', 'Live classes', 'حصص مباشرة')}</p>
            <button type="button" onClick={() => setPlan(c.id)} className="w-full h-12 rounded-2xl font-black bg-[#00e6a6]">
              {pending ? l('অবস্থা দেখুন', 'View status', 'عرض الحالة') : l('এখনই কিনুন', 'Buy now', 'اشتر الآن')}
            </button>
          </div>
        ))}
      </div>
      {plan && (
        <div className="fixed inset-0 z-[60] overflow-y-auto">
          <PendingPage initialPlan={plan} onClose={() => setPlan(null)} />
        </div>
      )}
    </div>
  )
}
