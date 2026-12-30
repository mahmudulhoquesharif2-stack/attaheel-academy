import { NextRequest, NextResponse } from 'next/server'
import { randomInt } from 'crypto'
import nodemailer from 'nodemailer'
import { db } from '@/lib/db'
import { hashPassword } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()
    if (typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ error: 'Enter your email' }, { status: 400 })
    }
    const user = process.env.SMTP_USER
    const pass = process.env.SMTP_PASS
    if (!user || !pass) {
      return NextResponse.json({ error: 'Email is not set up yet. Contact us on WhatsApp.' }, { status: 503 })
    }

    const address = email.trim().toLowerCase()
    // Same answer whether or not the account exists
    const done = NextResponse.json({ ok: true })
    const account = await db.user.findUnique({ where: { email: address } })
    if (!account || !account.isActive) return done

    const now = Date.now()
    const old = await db.passwordReset.findUnique({ where: { email: address } })
    const sameHour = !!old && now - old.windowStart.getTime() < 60 * 60 * 1000
    // One code a minute, five an hour
    if (old && (now - old.sentAt.getTime() < 60 * 1000 || (sameHour && old.sends >= 5))) return done

    const code = String(randomInt(100000, 1000000))
    const data = {
      codeHash: await hashPassword(code),
      expiresAt: new Date(now + 10 * 60 * 1000),
      attempts: 0,
      sends: sameHour ? old!.sends + 1 : 1,
      sentAt: new Date(now),
      windowStart: sameHour ? old!.windowStart : new Date(now),
    }
    await db.passwordReset.upsert({ where: { email: address }, create: { email: address, ...data }, update: data })

    const port = parseInt(process.env.SMTP_PORT || '587')
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port,
      secure: port === 465,
      auth: { user, pass },
    })
    await transporter.sendMail({
      from: `"At Taheel Academy" <${user}>`,
      to: address,
      subject: `${code} is your At Taheel password code`,
      text: `Your password reset code is ${code}. It works for 10 minutes.\n\nআপনার পাসওয়ার্ড বদলানোর কোড ${code}। ১০ মিনিট পর্যন্ত কাজ করবে।\n\nIf you did not ask for this, ignore this email.`,
    })
    return done
  } catch (error) {
    console.error('Forgot password error:', error)
    return NextResponse.json({ error: 'Could not send the email. Try again.' }, { status: 500 })
  }
}
