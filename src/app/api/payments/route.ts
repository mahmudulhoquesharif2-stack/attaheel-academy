import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { authenticate, requireInstructor } from '@/lib/middleware'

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
    const { transactionId, paymentMethod, plan } = body

    // The fee comes from the server, never from the browser
    const selectedPlan = plan === 'madrasha' ? 'madrasha' : 'general'
    const amount = selectedPlan === 'madrasha' ? '3900' : '5300'

    if (!transactionId || !paymentMethod) {
      return NextResponse.json(
        { error: 'Transaction ID and payment method are required' },
        { status: 400 }
      )
    }

    const payment = await db.payment.create({
      data: {
        userId: authResult.user.userId,
        transactionId,
        amount,
        paymentMethod,
        plan: selectedPlan,
        status: 'pending',
      },
    })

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
