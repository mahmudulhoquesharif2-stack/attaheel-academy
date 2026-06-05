import { NextRequest } from 'next/server'
import { verifyToken, type TokenPayload } from './auth'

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

export function authenticate(request: NextRequest): AuthResponse {
  const authHeader = request.headers.get('authorization')

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return {
      success: false,
      error: 'Authorization token required',
      status: 401,
    }
  }

  const token = authHeader.split(' ')[1]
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
