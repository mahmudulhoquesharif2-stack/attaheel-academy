import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { NextRequest } from 'next/server'
import { db } from './db'

const JWT_SECRET = process.env.JWT_SECRET ?? undefined
const JWT_EXPIRES_IN = '7d'
export const AUTH_COOKIE_NAME = 'attaheel_token'
export const AUTH_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7 // 7 days

export interface TokenPayload {
  userId: string
  email: string
  role: string
  paymentStatus: string
  iat?: number
  exp?: number
}

function ensureJwtSecret() {
  if (process.env.NODE_ENV === 'production' && !JWT_SECRET) {
    throw new Error('JWT_SECRET is required in production')
  }
}

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(12)
  return bcrypt.hash(password, salt)
}

export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export function generateToken(payload: TokenPayload): string {
  ensureJwtSecret()
  const secret = JWT_SECRET ?? 'dev-fallback-not-for-production'
  return jwt.sign(payload, secret, { expiresIn: JWT_EXPIRES_IN })
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    ensureJwtSecret()
    const secret = JWT_SECRET ?? 'dev-fallback-not-for-production'
    return jwt.verify(token, secret) as TokenPayload
  } catch (err) {
    return null
  }
}

export function createAuthCookie(token: string, isSecure = false): string {
  const maxAge = AUTH_COOKIE_MAX_AGE_SECONDS
  const secureFlag = isSecure ? 'Secure; ' : ''
  // HttpOnly, Path=/, SameSite=Lax
  return `${AUTH_COOKIE_NAME}=${token}; Path=/; HttpOnly; Max-Age=${maxAge}; SameSite=Lax; ${secureFlag}HttpOnly`
}

// Helper to extract and verify token from a NextRequest (App Router)
export async function getUserFromRequest(request: NextRequest) {
  try {
    // Try Authorization header first
    const authHeader = request.headers.get('authorization')
    let token: string | null = null
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1]
    }

    // Then try cookie
    if (!token) {
      // NextRequest.cookies.get returns a CookieValue | undefined in edge runtime
      const cookieToken = request.cookies.get(AUTH_COOKIE_NAME)
      if (cookieToken) token = cookieToken.value
    }

    if (!token) return null

    const payload = verifyToken(token)
    if (!payload) return null

    // Fetch user from DB
    const user = await db.user.findUnique({ where: { id: payload.userId } })
    if (!user) return null

    return { user, payload }
  } catch (err) {
    return null
  }
}
