import { NextRequest } from 'next/server'
import { verifyToken, type TokenPayload, AUTH_COOKIE_NAME } from './auth'

export interface AuthResult {
  success: true
  user: TokenPayload
}

export interface AuthError {
  success: false
  error: string
  status: number
}

export type AuthResponse = AuthResult | AuthError

/**
 * Authenticate a request using Bearer token or httpOnly cookie
 * Returns authenticated user payload or an error
 */
export function authenticate(request: NextRequest): AuthResponse {
  // Try Authorization header first
  const authHeader = request.headers.get('authorization')
  let token: string | null = null

  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1]
  }

  // Try cookie if no header token
  if (!token) {
    const cookieToken = request.cookies.get(AUTH_COOKIE_NAME)
    if (cookieToken) {
      token = cookieToken.value
    }
  }

  if (!token) {
    return {
      success: false,
      error: 'Authorization token required',
      status: 401,
    }
  }

  const payload = verifyToken(token)

  if (!payload) {
    return {
      success: false,
      error: 'Invalid or expired token',
      status: 401,
    }
  }

  return {
    success: true,
    user: payload,
  }
}

/**
 * Require instructor role for an authenticated request
 */
export function requireInstructor(request: NextRequest): AuthResponse {
  const authResult = authenticate(request)

  if (!authResult.success) {
    return authResult
  }

  if (authResult.user.role !== 'instructor') {
    return {
      success: false,
      error: 'Instructor access required',
      status: 403,
    }
  }

  return authResult
}

/**
 * Require admin role for an authenticated request
 */
export function requireAdmin(request: NextRequest): AuthResponse {
  const authResult = authenticate(request)

  if (!authResult.success) {
    return authResult
  }

  if (authResult.user.role !== 'admin') {
    return {
      success: false,
      error: 'Admin access required',
      status: 403,
    }
  }

  return authResult
}
