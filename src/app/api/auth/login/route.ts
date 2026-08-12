import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { verifyPassword, generateToken, createAuthCookie } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Normalize email - trim and lowercase
    const normalizedEmail = email.trim().toLowerCase()

    // Find user
    const user = await db.user.findUnique({ where: { email: normalizedEmail } })
    if (!user) {
      console.log('Login failed: user not found for email:', normalizedEmail)
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    // Check if account is active
    if (!user.isActive) {
      return NextResponse.json(
        { error: 'Account is deactivated' },
        { status: 403 }
      )
    }

    // Verify password
    const isValid = await verifyPassword(password, user.password)
    if (!isValid) {
      console.log('Login failed: wrong password for email:', normalizedEmail)
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    // Generate token
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      paymentStatus: user.paymentStatus,
    })

    // Determine if secure (for Secure cookie flag in production)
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
      { status: 200 }
    )

    // Set httpOnly cookie
    response.headers.set('Set-Cookie', cookieHeader)

    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
