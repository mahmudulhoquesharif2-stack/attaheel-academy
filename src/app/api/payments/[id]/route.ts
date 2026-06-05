import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireInstructor } from '@/lib/middleware'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authResult = requireInstructor(request)

    if (!authResult.success) {
      return NextResponse.json(
        { error: authResult.error },
        { status: authResult.status }
      )
    }

    const { id } = await params
    const body = await request.json()
    const { status, notes } = body

    if (!status || !['approved', 'rejected'].includes(status)) {
      return NextResponse.json(
        { error: 'Status must be "approved" or "rejected"' },
        { status: 400 }
      )
    }

    const payment = await db.payment.findUnique({
      where: { id },
      include: { user: true },
    })

    if (!payment) {
      return NextResponse.json(
        { error: 'Payment not found' },
        { status: 404 }
      )
    }

    const updatedPayment = await db.payment.update({
      where: { id },
      data: {
        status,
        notes: notes || null,
        reviewedBy: authResult.user.userId,
        reviewedAt: new Date(),
      },
    })

    const newPaymentStatus = status === 'approved' ? 'approved' : 'rejected'
    await db.user.update({
      where: { id: payment.userId },
      data: { paymentStatus: newPaymentStatus },
    })

    await db.notification.create({
      data: {
        userId: payment.userId,
        title: status === 'approved' ? 'Payment Approved' : 'Payment Rejected',
        message:
          status === 'approved'
            ? `Your payment (Transaction: ${payment.transactionId}) has been approved. You now have full access to the academy.`
            : `Your payment (Transaction: ${payment.transactionId}) has been rejected. Please contact the instructor for more details.`,
        type: status === 'approved' ? 'success' : 'warning',
      },
    })

    return NextResponse.json({ payment: updatedPayment })
  } catch (error) {
    console.error('Update payment error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
