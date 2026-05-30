import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabaseServer'
import { sendEmail, buildAdminNotificationEmail, buildUserConfirmationEmail } from '@/lib/nodemailer'
import { isValidEmail, checkRateLimit } from '@/lib/utils'
import { getSetting } from '@/lib/queries'

export async function POST(req: NextRequest) {
  try {
    // ── Rate limiting ────────────────────────
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      req.headers.get('x-real-ip') ||
      'unknown'

    if (!checkRateLimit(ip, 3, 3_600_000)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again in an hour.' },
        { status: 429 },
      )
    }

    // ── Parse body ───────────────────────────
    const body = await req.json()
    const { name, email, phone, subject, message } = body

    // ── Validate required fields ─────────────
    if (!name?.trim()) {
      return NextResponse.json({ error: 'Name is required.' }, { status: 400 })
    }
    if (!email?.trim()) {
      return NextResponse.json({ error: 'Email is required.' }, { status: 400 })
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }
    if (!subject?.trim()) {
      return NextResponse.json({ error: 'Subject is required.' }, { status: 400 })
    }
    if (!message?.trim()) {
      return NextResponse.json({ error: 'Message is required.' }, { status: 400 })
    }
    if (message.trim().length < 10) {
      return NextResponse.json({ error: 'Message must be at least 10 characters.' }, { status: 400 })
    }
    if (message.trim().length > 5000) {
      return NextResponse.json({ error: 'Message cannot exceed 5000 characters.' }, { status: 400 })
    }

    const sanitised = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || null,
      subject: subject.trim(),
      message: message.trim(),
    }

    // ── Save to database ─────────────────────
    const { error: dbError } = await supabaseServer
      .from('contacts')
      .insert([sanitised])
      .select()

    if (dbError) {
      console.error('Contact DB insert error:', dbError)
      return NextResponse.json(
        { error: 'Failed to save your message. Please try again.' },
        { status: 500 },
      )
    }

    // ── Send emails (non-blocking) ───────────
    const adminEmailHtml = buildAdminNotificationEmail(sanitised)

    // Admin notification always goes out. User auto-reply is gated by an
    // admin toggle (set on the Contacts page → Send auto-reply switch).
    const autoReplyEnabled = (await getSetting('user_auto_reply_enabled')) === 'true'

    const sends: Promise<unknown>[] = [
      sendEmail({
        to: process.env.ADMIN_EMAIL ?? process.env.GMAIL_USER ?? '',
        subject: `New Contact: ${sanitised.subject}`,
        html: adminEmailHtml,
      }),
    ]

    if (autoReplyEnabled) {
      sends.push(sendEmail({
        to: sanitised.email,
        subject: 'I received your message — Faraz Ahmad',
        html: buildUserConfirmationEmail(sanitised),
      }))
    }

    Promise.all(sends).catch((err) => console.error('Email send error:', err))

    return NextResponse.json({
      success: true,
      message: "Thanks for reaching out! I'll get back to you within 24 hours.",
    })
  } catch (error) {
    console.error('Contact route error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 },
    )
  }
}
