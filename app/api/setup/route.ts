import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { supabaseServer } from '@/lib/supabaseServer'

export async function POST(req: NextRequest) {
  try {
    const { seed_secret, username, password } = await req.json()

    // ── Validate seed secret ──────────────────
    if (!seed_secret || seed_secret !== process.env.SEED_SECRET) {
      return NextResponse.json(
        { error: 'Invalid seed secret.' },
        { status: 401 },
      )
    }

    // ── Validate inputs ───────────────────────
    if (!username || typeof username !== 'string' || username.trim().length < 3) {
      return NextResponse.json(
        { error: 'Username must be at least 3 characters.' },
        { status: 400 },
      )
    }

    if (!password || typeof password !== 'string' || password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters.' },
        { status: 400 },
      )
    }

    // ── Check if admin already exists ─────────
    const { data: existing, error: checkError } = await supabaseServer
      .from('admin_users')
      .select('id')
      .limit(1)

    if (checkError) {
      console.error('Setup DB check error:', checkError)
      return NextResponse.json(
        { error: 'Database error. Check Supabase connection.' },
        { status: 500 },
      )
    }

    if (existing && existing.length > 0) {
      return NextResponse.json(
        { error: 'Admin account already exists. Setup is disabled.' },
        { status: 409 },
      )
    }

    // ── Hash password ─────────────────────────
    const saltRounds = 12
    const password_hash = await bcrypt.hash(password, saltRounds)

    // ── Create admin user ─────────────────────
    const { data: admin, error: insertError } = await supabaseServer
      .from('admin_users')
      .insert([
        {
          username: username.trim().toLowerCase(),
          password_hash,
          is_active: true,
        },
      ])
      .select('id, username, created_at')
      .single()

    if (insertError) {
      console.error('Setup insert error:', insertError)
      return NextResponse.json(
        { error: 'Failed to create admin account.' },
        { status: 500 },
      )
    }

    if (process.env.NODE_ENV !== 'production') {
      console.log(`✓ Admin account created: ${admin.username}`)
    }

    return NextResponse.json({
      success: true,
      message: 'Admin account created successfully. You can now log in.',
      admin: { id: admin.id, username: admin.username },
    })
  } catch (error) {
    console.error('Setup error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred.' },
      { status: 500 },
    )
  }
}

// Disable GET — setup is POST only
export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 })
}
