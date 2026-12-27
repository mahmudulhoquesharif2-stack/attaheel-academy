'use client'

import { useState } from 'react'
import { matchSms, parseBkashSms, type PaymentRequest } from '@/lib/sms-match'

// The pasted SMS text stays in the browser. It is not sent or saved.
export function SmsMatch({
  payments,
  onApprove,
}: {
  payments: PaymentRequest[]
  onApprove: (id: string) => void
}) {
  const [text, setText] = useState('')
  const messages = parseBkashSms(text)

  return (
    <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 space-y-3 font-['Hind_Siliguri']">
      <h3 className="text-white font-bold">bKash SMS মিলান</h3>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="নিজের ফোনে bKash থেকে আসা SMS এখানে paste করুন (একসাথে অনেকগুলো দেওয়া যাবে)"
        className="w-full min-h-[110px] px-4 py-3 rounded-xl bg-[rgba(4,8,13,0.5)] border border-white/10 text-white text-sm"
      />
      {text.trim() && messages.length === 0 && (
        <p className="text-red-400 text-sm">কোনো টাকা পাওয়ার SMS পড়া যায়নি।</p>
      )}
      {messages.map((sms) => {
        const { payment, problems } = matchSms(sms, payments)
        let color = 'text-red-400'
        let label = '❌ কোনো অনুরোধ মেলেনি'
        if (payment?.status === 'approved') {
          color = 'text-[#94a3b8]'
          label = 'আগেই অনুমোদিত'
        } else if (payment?.status === 'rejected') {
          label = '❌ এই অনুরোধ আগে প্রত্যাখ্যাত হয়েছে'
        } else if (payment && problems.length) {
          color = 'text-[#fbbf24]'
          label = '⚠️ TrxID মিলেছে, বাকিটা দেখুন'
        } else if (payment) {
          color = 'text-[#00e6a6]'
          label = '✅ সব মিলেছে'
        }
        return (
          <div key={sms.trxId} className="bg-[rgba(4,8,13,0.5)] rounded-xl p-3 text-sm">
            <p className={`font-bold ${color}`}>{label}</p>
            <p className="text-white break-all">
              {sms.trxId} • ৳{sms.amount} • {sms.sender}
            </p>
            {payment && <p className="text-[#94a3b8]">{payment.user?.name}</p>}
            {problems.map((problem) => (
              <p key={problem} className="text-[#fbbf24]">{problem}</p>
            ))}
            {payment?.status === 'pending' && problems.length === 0 && (
              <button
                type="button"
                onClick={() => onApprove(payment.id)}
                className="mt-2 px-4 min-h-[44px] rounded-xl bg-[#00e6a6] text-[#07110d] font-bold"
              >
                অনুমোদন
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}
