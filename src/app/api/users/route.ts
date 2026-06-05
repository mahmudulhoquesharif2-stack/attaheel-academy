import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireInstructor } from '@/lib/middleware'

export async function GET(request: NextRequest) {
  try {
    const authResult = requireInstructor(request)

    if (!authResult.success) {
      return NextResponse.json(
        { error: authResult.error },
        { status: authResult.status }
      )
    }

    const users = await db.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        whatsapp: true,
        backgroundType: true,
        currentLevel: true,
        city: true,
        country: true,
        profilePhoto: true,
        paymentStatus: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ users })
  } catch (error) {
    console.error('Get users error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
