import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { authenticate, requireInstructor } from '@/lib/middleware'

export async function GET(request: NextRequest) {
  try {
    const authResult = authenticate(request)

    if (!authResult.success) {
      return NextResponse.json(
        { error: authResult.error },
        { status: authResult.status }
      )
    }

    const learningEvents = await db.learningEvent.findMany({
      where: { userId: authResult.user.userId },
      orderBy: { date: 'desc' },
    })

    return NextResponse.json({ learningEvents })
  } catch (error) {
    console.error('Get learning events error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const authResult = requireInstructor(request)

    if (!authResult.success) {
      return NextResponse.json(
        { error: authResult.error },
        { status: authResult.status }
      )
    }

    const body = await request.json()
    const { userId, title, description, date, type } = body

    if (!userId || !title || !date) {
      return NextResponse.json(
        { error: 'User ID, title, and date are required' },
        { status: 400 }
      )
    }

    const user = await db.user.findUnique({ where: { id: userId } })
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    const learningEvent = await db.learningEvent.create({
      data: {
        userId,
        title,
        description: description || null,
        date: new Date(date),
        type: type || 'class_completed',
      },
    })

    return NextResponse.json({ learningEvent }, { status: 201 })
  } catch (error) {
    console.error('Create learning event error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
