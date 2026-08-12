import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { hashPassword, generateToken, createAuthCookie } from '@/lib/auth'
import nodemailer from 'nodemailer'

/**
 * Send admin notification email when a new student registers
 * Non-blocking to avoid slowing down registration
 */
async function sendAdminNotification(data: {
  name: string
  email: string
  phone: string | null
  backgroundType: string | null
  currentLevel: string | null
  city: string | null
  country: string | null
}) {
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com'
  const smtpPort = parseInt(process.env.SMTP_PORT || '587')
  const smtpUser = process.env.SMTP_USER || ''
  const smtpPass = process.env.SMTP_PASS || ''
  const adminEmail = process.env.ADMIN_EMAIL || 'attaheelacademy@gmail.com'

  // Only send if SMTP credentials are configured
  if (!smtpUser || !smtpPass) {
    console.log('SMTP not configured. Skipping admin email notification.')
    console.log('Registration data:', JSON.stringify(data, null, 2))
    return
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    const registrationTime = new Date().toLocaleString('bn-BD', {
      timeZone: 'Asia/Dhaka',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })

    await transporter.sendMail({
      from: `"At Taheel Academy" <${smtpUser}>`,
      to: adminEmail,
      subject: '🆕 New Student Registration - At Taheel Academy',
      html: `
        <div style="font-family: 'Hind Siliguri', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #090d13; border-radius: 16px; border: 1px solid rgba(255,255,255,0.1);">
          <div style="text-align: center; margin-bottom: 24px;">
            <h2 style="color: #00e6a6; margin: 0;">New Student Registration</h2>
            <p style="color: #94a3b8; margin-top: 8px;">At Taheel Academy</p>
          </div>
          <div style="background: rgba(255,255,255,0.06); border-radius: 12px; padding: 20px; border: 1px solid rgba(255,255,255,0.1);">
            <table style="width: 100%; color: #cbd5e1; font-size: 15px;">
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                <td style="padding: 10px 0; color: #94a3b8;">Full Name</td>
                <td style="padding: 10px 0; color: #ffffff; font-weight: bold; text-align: right;">${data.name}</td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                <td style="padding: 10px 0; color: #94a3b8;">Email</td>
                <td style="padding: 10px 0; color: #00e6a6; text-align: right;">${data.email}</td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                <td style="padding: 10px 0; color: #94a3b8;">Phone</td>
                <td style="padding: 10px 0; color: #ffffff; text-align: right;">${data.phone || 'N/A'}</td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                <td style="padding: 10px 0; color: #94a3b8;">Background</td>
                <td style="padding: 10px 0; color: #ffffff; text-align: right;">${data.backgroundType === 'madrasha' ? 'মাদ্রাসা' : data.backgroundType === 'general' ? 'জেনারেল' : 'N/A'}</td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                <td style="padding: 10px 0; color: #94a3b8;">Current Level</td>
                <td style="padding: 10px 0; color: #ffffff; text-align: right;">${data.currentLevel || 'N/A'}</td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                <td style="padding: 10px 0; color: #94a3b8;">City</td>
                <td style="padding: 10px 0; color: #ffffff; text-align: right;">${data.city || 'N/A'}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #94a3b8;">Country</td>
                <td style="padding: 10px 0; color: #ffffff; text-align: right;">${data.country || 'N/A'}</td>
              </tr>
            </table>
          </div>
          <div style="text-align: center; margin-top: 20px; color: #94a3b8; font-size: 13px;">
            <p>Registration Time: ${registrationTime}</p>
          </div>
        </div>
      `,
    })

    console.log('Admin notification email sent successfully')
  } catch (error) {
    console.error('Failed to send admin notification email:', error)
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      email,
      password,
      confirmPassword,
      phone,
      whatsapp,
      backgroundType,
      currentLevel,
      city,
      country,
    } = body

    // Required field validation
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Name, email, and password are required' },
        { status: 400 }
      )
    }

    // Normalize email
    const normalizedEmail = email.trim().toLowerCase()
    const trimmedName = name.trim()

    // Password length validation
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      )
    }

    // Password confirmation check
    if (confirmPassword && password !== confirmPassword) {
      return NextResponse.json(
        { error: 'Passwords do not match' },
        { status: 400 }
      )
    }

    // Email uniqueness check
    const existingUser = await db.user.findUnique({ where: { email: normalizedEmail } })
    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 409 }
      )
    }

    // Phone uniqueness check (if provided)
    if (phone && phone.trim()) {
      const existingPhone = await db.user.findFirst({
        where: { phone: phone.trim() },
      })
      if (existingPhone) {
        return NextResponse.json(
          { error: 'Phone number already registered' },
          { status: 409 }
        )
      }
    }

    // Hash password with bcryptjs
    const hashedPassword = await hashPassword(password)

    // Create user with all fields
    const user = await db.user.create({
      data: {
        name: trimmedName,
        email: normalizedEmail,
        password: hashedPassword,
        phone: phone?.trim() || null,
        whatsapp: whatsapp?.trim() || null,
        backgroundType: backgroundType || null,
        currentLevel: currentLevel?.trim() || null,
        city: city?.trim() || null,
        country: country?.trim() || null,
        role: 'student',
        paymentStatus: 'none',
      },
    })

    // Generate JWT token
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      paymentStatus: user.paymentStatus,
    })

    // Send admin notification email (non-blocking)
    sendAdminNotification({
      name: user.name,
      email: user.email,
      phone: user.phone,
      backgroundType: user.backgroundType,
      currentLevel: user.currentLevel,
      city: user.city,
      country: user.country,
    }).catch((err) => {
      console.error('Admin notification error:', err)
    })

    // Create response with httpOnly cookie
    const isProduction = process.env.NODE_ENV === 'production'
    const cookieHeader = createAuthCookie(token, isProduction)

    const response = NextResponse.json(
      {
        token,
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
      },
      { status: 201 }
    )

    // Set httpOnly cookie
    response.headers.set('Set-Cookie', cookieHeader)

    return response
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
