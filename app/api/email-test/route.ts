import { NextRequest, NextResponse } from 'next/server'
import { isAuthed } from '@/lib/auth'
import transporter from '@/lib/nodemailer'

/**
 * GET /api/email-test  —  admin-only nodemailer/Gmail diagnostic.
 *
 * Reports which env vars are set (booleans only — never leaks values) and
 * runs `transporter.verify()` to talk to Gmail's SMTP server. Returns the
 * raw SMTP error code/response on failure, which usually tells you the
 * exact problem (bad password, blocked port, wrong account, etc.).
 *
 * Usage: log in to /login, then visit /api/email-test in the same browser tab.
 */
export async function GET(req: NextRequest) {
  if (!isAuthed(req)) {
    return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  }

  const pwd = process.env.GMAIL_APP_PASSWORD ?? ''
  const env = {
    GMAIL_USER_set: !!process.env.GMAIL_USER,
    GMAIL_APP_PASSWORD_set: !!process.env.GMAIL_APP_PASSWORD,
    GMAIL_APP_PASSWORD_length: pwd.length,                // expected: 16
    GMAIL_APP_PASSWORD_has_spaces: pwd.includes(' '),     // expected: false
    ADMIN_EMAIL_set: !!process.env.ADMIN_EMAIL,
  }

  try {
    await transporter.verify()
    return NextResponse.json({
      ok: true,
      message: 'SMTP connection to Gmail succeeded — credentials are valid.',
      env,
    })
  } catch (error) {
    const e = error as { code?: string; response?: string; responseCode?: number; message?: string }
    return NextResponse.json({
      ok: false,
      env,
      error: {
        code: e.code ?? null,
        responseCode: e.responseCode ?? null,
        response: e.response ?? null,
        message: e.message ?? String(error),
      },
    }, { status: 500 })
  }
}
