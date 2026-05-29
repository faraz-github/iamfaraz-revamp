import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { supabaseServer } from '@/lib/supabaseServer'
import { signToken, COOKIE_OPTIONS } from '@/lib/jwt'
import { updateLastLogin } from '@/lib/mutations'

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json()

    // ── Validate inputs ───────────────────────
    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required.' },
        { status: 400 },
      )
    }

    // ── Look up admin user ────────────────────
    const { data: admin, error } = await supabaseServer
      .from('admin_users')
      .select('id, username, password_hash, is_active')
      .eq('username', username.trim().toLowerCase())
      .single()

    if (error || !admin) {
      // Use generic error to prevent username enumeration
      return NextResponse.json(
        { error: 'Invalid username or password.' },
        { status: 401 },
      )
    }

    // ── Check if account is active ────────────
    if (!admin.is_active) {
      return NextResponse.json(
        { error: 'This account has been disabled.' },
        { status: 403 },
      )
    }

    // ── Verify password ───────────────────────
    const passwordMatch = await bcrypt.compare(password, admin.password_hash)
    if (!passwordMatch) {
      return NextResponse.json(
        { error: 'Invalid username or password.' },
        { status: 401 },
      )
    }

    // ── Sign JWT ──────────────────────────────
    const token = signToken({ sub: admin.id, username: admin.username })

    // ── Update last login (non-critical) ──────
    await updateLastLogin(admin.id)

    // ── Set HTTP-only cookie ──────────────────
    const response = NextResponse.json({
      success: true,
      message: 'Logged in successfully.',
      redirect: '/dashboard',
    })

    response.cookies.set({
      name: COOKIE_OPTIONS.name,
      value: token,
      httpOnly: COOKIE_OPTIONS.httpOnly,
      secure: COOKIE_OPTIONS.secure,
      sameSite: COOKIE_OPTIONS.sameSite,
      path: COOKIE_OPTIONS.path,
      maxAge: COOKIE_OPTIONS.maxAge,
    })

    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 },
    )
  }
}
