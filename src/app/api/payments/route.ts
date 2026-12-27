import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { authenticate, requireInstructor } from '@/lib/middleware'
import { normalizeSenderNumber, normalizeTrxId } from '@/lib/payment-input'

export async function POST(request: NextRequest) {
  try {
    const authResult = authenticate(request)

    if (!authResult.success) {
      return NextResponse.json(
        { error: authResult.error },
        { status: authResult.status }
      )
    }

    const body = await request.json()
    const { plan } = body
    const paymentMethod = 'bkash'
    const transactionId = normalizeTrxId(body.transactionId)
    const senderNumber = normalizeSenderNumber(body.senderNumber)

    // The fee comes from the server, never from the browser
    const selectedPlan = plan === 'madrasha' ? 'madrasha' : 'general'
    const amount = selectedPlan === 'madrasha' ? '3900' : '5300'

    if (!transactionId) {
      return NextResponse.json({ error: 'TrxID দিন' }, { status: 400 })
    }
    if (!senderNumber) {
      return NextResponse.json(
        { error: 'যে bKash নম্বর থেকে টাকা পাঠিয়েছেন, সেই ১১ সংখ্যার নম্বর দিন' },
        { status: 400 }
      )
    }

    // One TrxID can be used once. A rejected one may be sent again.
    // Serializable, so two requests at the same moment cannot both pass.
    const payment = await db.$transaction(
      async (tx) => {
        const used = await tx.payment.findFirst({
          where: {
            transactionId: { equals: transactionId, mode: 'insensitive' },
            status: { not: 'rejected' },
          },
        })
        if (used) return null

        return tx.payment.create({
          data: {
            userId: authResult.user.userId,
            transactionId,
            senderNumber,
            amount,
            paymentMethod,
            plan: selectedPlan,
            status: 'pending',
          },
        })
      },
      { isolationLevel: 'Serializable' }
    )

    if (!payment) {
      return NextResponse.json(
        { error: 'এই TrxID আগে জমা দেওয়া হয়েছে। ভুল মনে হলে WhatsApp-এ জানান।' },
        { status: 409 }
      )
    }

    await db.user.update({
      where: { id: authResult.user.userId },
      data: { paymentStatus: 'pending' },
    })

    return NextResponse.json({ payment }, { status: 201 })
  } catch (error) {
    console.error('Submit payment error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const authResult = requireInstructor(request)

    if (!authResult.success) {
      return NextResponse.json(
        { error: authResult.error },
        { status: authResult.status }
      )
    }

    const payments = await db.payment.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ payments })
  } catch (error) {
    console.error('Get payments error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
