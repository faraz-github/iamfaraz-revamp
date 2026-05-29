import type { NextRequest } from 'next/server'
import { verifyToken, COOKIE_NAME } from './jwt'

/**
 * Returns true if the request carries a valid admin JWT cookie.
 *
 * Centralised here (see CODEBASE_AUDIT #2) so the auth check lives in exactly
 * one place. Previously this exact function was copy-pasted into all 12
 * protected API routes — a maintenance and security risk, since changing the
 * check (role handling, expiry, etc.) meant editing 12 files and any missed
 * file would silently keep the old logic.
 */
export function isAuthed(req: NextRequest): boolean {
  try {
    const token = req.cookies.get(COOKIE_NAME)?.value
    if (!token) return false
    verifyToken(token)
    return true
  } catch {
    return false
  }
}
