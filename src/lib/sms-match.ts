// Reads bKash "You have received" SMS text and compares it with payment requests

export interface ReceivedSms {
  trxId: string
  amount: number
  sender: string
}

export interface PaymentRequest {
  id: string
  transactionId: string
  senderNumber: string | null
  amount: string
  status: string
  user: { name: string; email: string }
}

export function parseBkashSms(text: string): ReceivedSms[] {
  const found = new Map<string, ReceivedSms>()
  // One part per SMS, so details of two messages never mix
  for (const part of text.split(/(?=You have received)/i)) {
    const m = part.match(
      /^You have received\s+Tk\s*([\d,]+(?:\.\d+)?)\s+from\s+(01\d{9})\b[\s\S]*?\bTrxID\s+([A-Z0-9]+)/i
    )
    if (!m) continue
    const trxId = m[3].toUpperCase()
    found.set(trxId, { trxId, amount: Number(m[1].replace(/,/g, '')), sender: m[2] })
  }
  return [...found.values()]
}

export function matchSms(sms: ReceivedSms, payments: PaymentRequest[]) {
  const same = payments.filter((p) => p.transactionId.toUpperCase() === sms.trxId)
  const payment =
    same.find((p) => p.status === 'approved') ||
    same.find((p) => p.status === 'pending') ||
    same[0]
  const problems: string[] = []
  if (payment) {
    if (Number(payment.amount) !== sms.amount) {
      problems.push(`টাকা এসেছে ৳${sms.amount}, দরকার ৳${payment.amount}`)
    }
    if (payment.senderNumber !== sms.sender) {
      problems.push(`SMS-এর নম্বর ${sms.sender}, ফর্মে ${payment.senderNumber || 'নেই'}`)
    }
  }
  return { payment, problems }
}
