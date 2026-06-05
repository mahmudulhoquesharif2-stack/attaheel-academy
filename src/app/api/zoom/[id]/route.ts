import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireInstructor } from '@/lib/middleware'

export async function DELETE(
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

    const zoomClass = await db.zoomClass.findUnique({ where: { id } })

    if (!zoomClass) {
      return NextResponse.json(
        { error: 'Zoom class not found' },
        { status: 404 }
      )
    }

    await db.zoomClass.delete({ where: { id } })

    return NextResponse.json({ message: 'Zoom class deleted successfully' })
  } catch (error) {
    console.error('Delete zoom class error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
