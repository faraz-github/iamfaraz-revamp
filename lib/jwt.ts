import jwt from 'jsonwebtoken'
import type { JWTPayload } from './types'

const SECRET = process.env.JWT_SECRET

if (!SECRET) {
  throw new Error('JWT_SECRET is not defined in environment variables')
}

const EXPIRES_IN = '7d'
const COOKIE_NAME = 'admin_token'

// ── Token operations ──────────────────────────

export function signToken(payload: Omit<JWTPayload, 'iat' | 'exp'>): string {
  return jwt.sign(payload, SECRET!, { expiresIn: EXPIRES_IN })
}

export function verifyToken(token: string): JWTPayload {
  return jwt.verify(token, SECRET!) as JWTPayload
}

// ── Cookie helpers ────────────────────────────

export const COOKIE_OPTIONS = {
  name: COOKIE_NAME,
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
  maxAge: 60 * 60 * 24 * 7, // 7 days in seconds
}

export { COOKIE_NAME }
