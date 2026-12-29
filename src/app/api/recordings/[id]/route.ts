import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireInstructor } from '@/lib/middleware'

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = requireInstructor(request)
  if (!auth.success) return NextResponse.json({ error: auth.error }, { status: auth.status })
  const { id } = await params
  await db.recording.deleteMany({ where: { id } })
  return NextResponse.json({ ok: true })
}
