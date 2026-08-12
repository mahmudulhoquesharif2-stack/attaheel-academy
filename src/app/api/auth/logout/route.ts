import { NextRequest, NextResponse } from 'next/server'
import { authenticate } from '@/lib/middleware'
import { createLogoutCookie } from '@/lib/auth'

/**
 * Logout endpoint: invalidate session by clearing the httpOnly cookie
 */
export async function POST(request: NextRequest) {
  try {
    // Verify user is authenticated (optional, but good practice)
    const authResult = authenticate(request)
    if (!authResult.success) {
      return NextResponse.json(
        { error: authResult.error },
        { status: authResult.status }
      )
    }

    const response = NextResponse.json(
      { message: 'Logged out successfully' },
      { status: 200 }
    )

    // Clear the authentication cookie
    response.headers.set('Set-Cookie', createLogoutCookie())

    return response
  } catch (error) {
    console.error('Logout error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
