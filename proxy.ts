import { NextRequest, NextResponse } from 'next/server'
import { jwtVerify } from 'jose'

// Next.js 16: the `middleware` file convention was renamed to `proxy`.
// Same logic as before — only the filename and exported function name change.
// proxy runs on the Node.js runtime; jose works there just as it did on Edge.

const COOKIE_NAME = 'admin_token'
const PROTECTED_PATHS = ['/dashboard']
const AUTH_PATHS = ['/login']

async function verifyJWT(token: string): Promise<boolean> {
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET)
    await jwtVerify(token, secret)
    return true
  } catch {
    return false
  }
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  const token = req.cookies.get(COOKIE_NAME)?.value

  const isProtected = PROTECTED_PATHS.some((path) => pathname.startsWith(path))
  const isAuthPath = AUTH_PATHS.some((path) => pathname.startsWith(path))

  // ── Protect dashboard routes ──────────────────
  if (isProtected) {
    if (!token) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('from', pathname)
      return NextResponse.redirect(loginUrl)
    }

    const valid = await verifyJWT(token)
    if (!valid) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('from', pathname)
      const response = NextResponse.redirect(loginUrl)
      response.cookies.delete(COOKIE_NAME)
      return response
    }

    return NextResponse.next()
  }

  // ── Redirect to dashboard if already logged in ─
  if (isAuthPath && token) {
    const valid = await verifyJWT(token)
    if (valid) {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/login'],
}
