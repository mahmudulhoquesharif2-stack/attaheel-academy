import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { hashPassword, verifyPassword } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const { email, code, password } = await request.json()
    if (typeof email !== 'string' || typeof code !== 'string' || typeof password !== 'string' || password.length < 6) {
      return NextResponse.json({ error: 'Enter the code and a password of 6 or more characters' }, { status: 400 })
    }
    const address = email.trim().toLowerCase()

    // Count the try before checking it: five tries per code
    const open = await db.passwordReset.updateMany({
      where: { email: address, attempts: { lt: 5 }, expiresAt: { gt: new Date() } },
      data: { attempts: { increment: 1 } },
    })
    const row = open.count ? await db.passwordReset.findUnique({ where: { email: address } }) : null
    if (!row || !(await verifyPassword(code.trim(), row.codeHash))) {
      return NextResponse.json({ error: 'Wrong or expired code' }, { status: 400 })
    }

    const hashed = await hashPassword(password)
    await db.$transaction([
      db.user.update({ where: { email: address }, data: { password: hashed } }),
      db.passwordReset.delete({ where: { email: address } }),
      db.loginAttempt.deleteMany({ where: { email: address } }),
    ])
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Reset password error:', error)
    return NextResponse.json({ error: 'Something went wrong. Try again.' }, { status: 500 })
  }
}
