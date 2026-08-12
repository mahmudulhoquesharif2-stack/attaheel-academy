import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { authenticate } from '@/lib/middleware'

/**
 * Get current authenticated user
 * Supports both Bearer token and httpOnly cookie authentication
 */
export async function GET(request: NextRequest) {
  try {
    const authResult = authenticate(request)

    if (!authResult.success) {
      return NextResponse.json(
        { error: authResult.error },
        { status: authResult.status }
      )
    }

    const user = await db.user.findUnique({
      where: { id: authResult.user.userId },
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        whatsapp: user.whatsapp,
        backgroundType: user.backgroundType,
        currentLevel: user.currentLevel,
        city: user.city,
        country: user.country,
        paymentStatus: user.paymentStatus,
        profilePhoto: user.profilePhoto,
        isActive: user.isActive,
        createdAt: user.createdAt,
      },
    })
  } catch (error) {
    console.error('Get current user error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
