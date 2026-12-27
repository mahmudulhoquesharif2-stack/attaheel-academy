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

    // Read from the database: the token may hold an old role or payment status
    const user = await db.user.findUnique({
      where: { id: authResult.user.userId },
      select: { role: true, paymentStatus: true, isActive: true },
    })

    const allowed =
      user?.isActive &&
      (user.role === 'instructor' || user.paymentStatus === 'approved')

    if (!allowed) {
      return NextResponse.json(
        { error: 'Approved enrollment required' },
        { status: 403 }
      )
    }

    const zoomClasses = await db.zoomClass.findMany({
      where: { isActive: true },
      orderBy: { date: 'asc' },
    })

    return NextResponse.json({ zoomClasses })
  } catch (error) {
    console.error('Get zoom classes error:', error)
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
    const { title, date, time, zoomUrl, description } = body

    if (!title || !date || !time || !zoomUrl) {
      return NextResponse.json(
        { error: 'Title, date, time, and zoom URL are required' },
        { status: 400 }
      )
    }

    const zoomClass = await db.zoomClass.create({
      data: {
        title,
        date: new Date(date),
        time,
        zoomUrl,
        description: description || null,
        createdBy: authResult.user.userId,
      },
    })

    return NextResponse.json({ zoomClass }, { status: 201 })
  } catch (error) {
    console.error('Create zoom class error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
