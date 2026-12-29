import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { authenticate, requireInstructor } from '@/lib/middleware'

export async function GET(request: NextRequest) {
  const auth = authenticate(request)
  if (!auth.success) return NextResponse.json({ error: auth.error }, { status: auth.status })

  // Checked in the database: unpaid students never receive a video link
  const user = await db.user.findUnique({ where: { id: auth.user.userId } })
  if (!user?.isActive || (user.role !== 'instructor' && user.paymentStatus !== 'approved')) {
    return NextResponse.json({ error: 'Approved enrollment required' }, { status: 403 })
  }
  const recordings = await db.recording.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json({ recordings })
}

export async function POST(request: NextRequest) {
  const auth = requireInstructor(request)
  if (!auth.success) return NextResponse.json({ error: auth.error }, { status: auth.status })

  const { title, url } = await request.json()
  const videoId = String(url || '').match(/(?:youtu\.be\/|[?&]v=|\/(?:live|shorts|embed)\/)([\w-]{11})/)?.[1]
  if (!String(title || '').trim() || !videoId) {
    return NextResponse.json({ error: 'শিরোনাম আর সঠিক YouTube লিংক দিন' }, { status: 400 })
  }
  const recording = await db.recording.create({ data: { title: String(title).trim(), videoId } })
  return NextResponse.json({ recording }, { status: 201 })
}
