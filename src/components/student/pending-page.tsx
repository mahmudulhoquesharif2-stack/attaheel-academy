'use client'

import { useState } from 'react'
import { useAuthStore } from '@/lib/auth-store'
import { useNavStore } from '@/lib/nav-store'
import { useLanguageStore } from '@/lib/i18n'
import { normalizeSenderNumber } from '@/lib/payment-input'
import {
  Clock,
  Copy,
  CheckCircle,
  XCircle,
  CreditCard,
  Send,
  ArrowLeft,
  X,
} from 'lucide-react'

const BKASH_NUMBER = '01310787139'
const WHATSAPP_NUMBER = '8801310787139'
const COURSE_FEES = { madrasha: '3900', general: '5300' } as const
type Plan = 'madrasha' | 'general'

export function PendingPage({ initialPlan = 'general', onClose }: { initialPlan?: 'madrasha' | 'general'; onClose?: () => void }) {
  const { user, token, setUser } = useAuthStore()
  const { setView } = useNavStore()
  const { t, locale } = useLanguageStore()
  const paymentStatus = user?.paymentStatus || 'none'

  const [transactionId, setTransactionId] = useState('')
  const [senderNumber, setSenderNumber] = useState('')
  const [plan, setPlan] = useState<Plan>(initialPlan)
  // Display only: the server sets the real amount from the plan
  const amount = COURSE_FEES[plan]
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!transactionId.trim()) {
      setError(locale === 'ar' ? 'أدخل معرف المعاملة' : locale === 'en' ? 'Enter transaction ID' : 'ট্রানজেকশন আইডি দিন')
      return
    }
    if (!normalizeSenderNumber(senderNumber)) {
      setError(locale === 'ar' ? 'أدخل رقم bKash المرسِل (11 رقمًا)' : locale === 'en' ? 'Enter the 11-digit bKash number you sent from' : 'যে bKash নম্বর থেকে টাকা পাঠিয়েছেন, সেই ১১ সংখ্যার নম্বর দিন')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          transactionId: transactionId.trim(),
          senderNumber,
          paymentMethod: 'bkash',
          plan,
        }),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error || (locale === 'ar' ? 'فشل إرسال الدفع' : locale === 'en' ? 'Failed to submit payment' : 'পেমেন্ট জমা দিতে সমস্যা হয়েছে'))
        return
      }

      setSuccess(true)
      // Update user paymentStatus in store
      if (user) {
        setUser({ ...user, paymentStatus: 'pending' })
      }
    } catch {
      setError(locale === 'ar' ? 'خطأ في الشبكة' : locale === 'en' ? 'Network error' : 'নেটওয়ার্ক ত্রুটি')
    } finally {
      setLoading(false)
    }
  }

  // Message the student can send on WhatsApp. It does not confirm a payment:
  // the instructor still checks the TrxID in the bKash app.
  const trx = transactionId.trim()
  // Every registration field except the password; empty ones are left out
  const background =
    user?.backgroundType === 'madrasha' ? 'মাদরাসা' : user?.backgroundType === 'general' ? 'জেনারেল' : ''
  const details: [string, string | null | undefined][] = [
    ['নাম', user?.name],
    ['ইমেইল', user?.email],
    ['ফোন', user?.phone],
    ['WhatsApp', user?.whatsapp],
    ['ব্যাকগ্রাউন্ড', background],
    ['বর্তমান শ্রেণি/স্তর', user?.currentLevel],
    ['শহর', user?.city],
    ['দেশ', user?.country],
  ]
  const message = [
    'আসসালামু আলাইকুম। আমি At Taheel Academy-তে ভর্তি হতে চাই।',
    ...details.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
    ...(trx ? [`bKash TrxID: ${trx}`, `টাকা: ${amount}`] : []),
    ...(trx && senderNumber.trim() ? [`প্রেরকের bKash নম্বর: ${senderNumber.trim()}`] : []),
  ].join('\n')
  const whatsappLink = (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 flex items-center justify-center w-full min-h-[44px] rounded-xl border border-[#00e6a6]/40 text-[#00e6a6] text-sm font-bold font-['Hind_Siliguri']"
    >
      {locale === 'ar' ? 'راسلنا على واتساب' : locale === 'en' ? 'Message us on WhatsApp' : 'WhatsApp-এ মেসেজ দিন'}
    </a>
  )

  const handleGoHome = () => {
    if (onClose) onClose()
    else setView('landing')
  }

  // Payment pending state
  if (paymentStatus === 'pending') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#090d13]">
        <div className="w-full max-w-md glass rounded-2xl p-6 sm:p-8 text-center relative">
          <button
            onClick={handleGoHome}
            className="absolute top-4 right-4 text-[#94a3b8] hover:text-white transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-20 h-20 rounded-full bg-[#fbbf24]/10 flex items-center justify-center mx-auto mb-6">
            <Clock className="w-10 h-10 text-[#fbbf24]" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3 font-['Hind_Siliguri']">
            {t.student.paymentPending}
          </h2>
          <p className="text-[#94a3b8] mb-6 font-['Hind_Siliguri'] leading-relaxed">
            {t.student.paymentPendingDesc}
          </p>
          <div className="bg-[#fbbf24]/5 border border-[#fbbf24]/20 rounded-xl px-4 py-3 text-[#fbbf24] text-sm font-['Hind_Siliguri']">
            ⏳ {t.student.paymentPendingWait}
          </div>
          {whatsappLink}
          <button
            onClick={handleGoHome}
            className="mt-6 inline-flex items-center gap-2 text-[#94a3b8] hover:text-white text-sm transition-colors font-['Hind_Siliguri'] min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.student.goToHome}
          </button>
        </div>
      </div>
    )
  }

  // Payment rejected state
  if (paymentStatus === 'rejected') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#090d13]">
        <div className="w-full max-w-md glass rounded-2xl p-6 sm:p-8 text-center relative">
          <button
            onClick={handleGoHome}
            className="absolute top-4 right-4 text-[#94a3b8] hover:text-white transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6">
            <XCircle className="w-10 h-10 text-red-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3 font-['Hind_Siliguri']">
            {t.student.paymentRejected}
          </h2>
          <p className="text-[#94a3b8] mb-6 font-['Hind_Siliguri'] leading-relaxed">
            {t.student.paymentRejectedDesc}
          </p>
          <PaymentForm
            transactionId={transactionId}
            setTransactionId={setTransactionId}
            senderNumber={senderNumber}
            setSenderNumber={setSenderNumber}
            amount={amount}
            plan={plan}
            setPlan={setPlan}
            loading={loading}
            error={error}
            success={success}
            onSubmit={handleSubmit}
            t={t}
            locale={locale}
          />
          {whatsappLink}
        </div>
      </div>
    )
  }

  // No payment submitted yet (paymentStatus = "none")
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#090d13]">
      <div className="w-full max-w-md glass rounded-2xl p-6 sm:p-8 text-center relative">
        <button
          onClick={handleGoHome}
          className="absolute top-4 right-4 text-[#94a3b8] hover:text-white transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>
        {!success ? (
          <>
            <div className="w-20 h-20 rounded-full bg-[#00e6a6]/10 flex items-center justify-center mx-auto mb-6">
              <CreditCard className="w-10 h-10 text-[#00e6a6]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3 font-['Hind_Siliguri']">
              {t.student.submitPayment}
            </h2>
            <p className="text-[#94a3b8] mb-6 font-['Hind_Siliguri'] leading-relaxed">
              {t.student.submitPaymentDesc}
            </p>
            <PaymentForm
              transactionId={transactionId}
              setTransactionId={setTransactionId}
              senderNumber={senderNumber}
              setSenderNumber={setSenderNumber}
              amount={amount}
              plan={plan}
              setPlan={setPlan}
              loading={loading}
              error={error}
              success={success}
              onSubmit={handleSubmit}
              t={t}
              locale={locale}
            />
            {whatsappLink}
          </>
        ) : (
          <>
            <div className="w-20 h-20 rounded-full bg-[#00e6a6]/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-[#00e6a6]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3 font-['Hind_Siliguri']">
              {t.student.paymentSubmitted}
            </h2>
            <p className="text-[#94a3b8] mb-6 font-['Hind_Siliguri'] leading-relaxed">
              {t.student.paymentSubmittedDesc}
            </p>
            <div className="bg-[#00e6a6]/5 border border-[#00e6a6]/20 rounded-xl px-4 py-3 text-[#00e6a6] text-sm font-['Hind_Siliguri']">
              ✅ {locale === 'ar' ? 'تم إرسال الدفع، في انتظار الموافقة' : locale === 'en' ? 'Payment submitted, awaiting approval' : 'পেমেন্ট জমা দেওয়া হয়েছে, অনুমোদনের অপেক্ষায়'}
            </div>
            {whatsappLink}
            <button
              onClick={handleGoHome}
              className="mt-6 inline-flex items-center gap-2 text-[#94a3b8] hover:text-white text-sm transition-colors font-['Hind_Siliguri'] min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.student.goToHome}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

interface PaymentFormProps {
  transactionId: string
  setTransactionId: (v: string) => void
  senderNumber: string
  setSenderNumber: (v: string) => void
  amount: string
  plan: Plan
  setPlan: (v: Plan) => void
  loading: boolean
  error: string
  success: boolean
  onSubmit: (e: React.FormEvent) => void
  t: ReturnType<typeof useLanguageStore>['t']
  locale: string
}

function PaymentForm({
  transactionId,
  setTransactionId,
  senderNumber,
  setSenderNumber,
  amount,
  plan,
  setPlan,
  loading,
  error,
  success,
  onSubmit,
  t,
  locale,
}: PaymentFormProps) {
  const [copied, setCopied] = useState(false)

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(BKASH_NUMBER)
    } catch {
      // Older or in-app browsers without the Clipboard API
      const field = document.createElement('textarea')
      field.value = BKASH_NUMBER
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      const ok = document.execCommand('copy')
      field.remove()
      if (!ok) return
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <form onSubmit={onSubmit} className="text-left space-y-4 mt-6">
      {error && (
        <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-['Hind_Siliguri']">
          {error}
        </div>
      )}

      {/* Plan Selection */}
      <div>
        <label className="block text-[#cbd5e1] text-sm font-bold mb-2 font-['Hind_Siliguri']">
          {t.student.planSelection}
        </label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setPlan('madrasha')}
            className={`px-4 py-3 rounded-xl text-sm font-bold font-['Hind_Siliguri'] transition-all min-h-[44px] ${
              plan === 'madrasha'
                ? 'bg-[#38bdf8] text-[#07110d] border border-[#38bdf8]'
                : 'bg-white/[0.06] text-[#94a3b8] border border-white/10 hover:text-white'
            }`}
          >
            {t.student.madrasha}
            <span className="block text-xs opacity-70 mt-0.5">৳ {locale === 'ar' ? '٣٬٩٠٠' : locale === 'en' ? '3,900' : '৩,৯০০'}</span>
          </button>
          <button
            type="button"
            onClick={() => setPlan('general')}
            className={`px-4 py-3 rounded-xl text-sm font-bold font-['Hind_Siliguri'] transition-all min-h-[44px] ${
              plan === 'general'
                ? 'bg-[#fbbf24] text-[#07110d] border border-[#fbbf24]'
                : 'bg-white/[0.06] text-[#94a3b8] border border-white/10 hover:text-white'
            }`}
          >
            {t.student.general}
            <span className="block text-xs opacity-70 mt-0.5">৳ {locale === 'ar' ? '٥٬٣٠٠' : locale === 'en' ? '5,300' : '৫,৩০০'}</span>
          </button>
        </div>
      </div>

      {/* Amount */}
      <div>
        <label className="block text-[#cbd5e1] text-sm font-bold mb-2 font-['Hind_Siliguri']">
          {t.student.amount}
        </label>
        <input
          type="text"
          value={amount}
          readOnly
          required
          className="w-full h-12 px-4 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-[#94a3b8] text-sm focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
        />
      </div>

      {/* How to pay */}
      <div className="rounded-xl border border-[#fbbf24]/30 bg-[#fbbf24]/5 px-4 py-3 text-sm text-[#fbbf24] font-['Hind_Siliguri'] leading-relaxed">
        <p>
          {locale === 'ar' ? 'أولاً أرسل المبلغ عبر bKash (Send Money) إلى:' : locale === 'en' ? 'First, use bKash Send Money to:' : 'আগে bKash থেকে এই নম্বরে Send Money করুন:'}
        </p>
        <p className="select-all text-2xl font-black font-['Inter'] my-1">{BKASH_NUMBER}</p>
        <button
          type="button"
          onClick={copyNumber}
          className="mb-2 inline-flex items-center gap-2 px-4 min-h-[44px] rounded-xl bg-[#fbbf24] text-[#07110d] text-sm font-bold"
        >
          <Copy className="w-4 h-4" />
          {copied
            ? locale === 'ar' ? 'تم النسخ' : locale === 'en' ? 'Copied' : 'কপি হয়েছে'
            : locale === 'ar' ? 'انسخ الرقم' : locale === 'en' ? 'Copy the number' : 'নাম্বারটি কপি করুন'}
        </button>
        <p>
          {locale === 'ar' ? 'ثم اكتب معرف المعاملة (TrxID) أدناه.' : locale === 'en' ? 'Then enter the TrxID below.' : 'তারপর পাওয়া TrxID নিচে লিখুন।'}
        </p>
      </div>

      {/* Sender number */}
      <div>
        <label className="block text-[#cbd5e1] text-sm font-bold mb-2 font-['Hind_Siliguri']">
          {locale === 'ar' ? 'رقم bKash المرسِل' : locale === 'en' ? 'Your bKash number (sent from)' : 'যে bKash নম্বর থেকে টাকা পাঠিয়েছেন'}
        </label>
        <input
          type="tel"
          inputMode="numeric"
          placeholder="01XXXXXXXXX"
          value={senderNumber}
          onChange={(e) => setSenderNumber(e.target.value)}
          required
          className="w-full h-12 px-4 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-[#94a3b8] text-sm focus:border-[#00e6a6] transition-colors font-['Inter']"
        />
      </div>

      {/* Transaction ID */}
      <div>
        <label className="block text-[#cbd5e1] text-sm font-bold mb-2 font-['Hind_Siliguri']">
          {t.student.transactionId}
        </label>
        <input
          type="text"
          placeholder={locale === 'ar' ? 'أدخل معرف المعاملة' : locale === 'en' ? 'Enter transaction ID' : 'ট্রানজেকশন আইডি লিখুন'}
          value={transactionId}
          onChange={(e) => setTransactionId(e.target.value)}
          required
          className="w-full h-12 px-4 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-[#94a3b8] text-sm focus:border-[#00e6a6] transition-colors font-['Inter']"
        />
      </div>

      <button
        type="submit"
        disabled={loading || success}
        className="w-full h-12 rounded-xl font-bold text-[#07110d] transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-['Hind_Siliguri'] min-h-[44px]"
        style={{
          background: 'linear-gradient(180deg, #00e6a6, #00c98f)',
          boxShadow: '0 0 28px rgba(0, 230, 166, 0.18)',
        }}
      >
        <Send className="w-4 h-4" />
        {loading ? t.student.submitting : t.student.submitPaymentButton}
      </button>
    </form>
  )
}
