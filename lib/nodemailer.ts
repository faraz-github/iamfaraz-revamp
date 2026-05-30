import nodemailer from 'nodemailer'

// ── Transporter ───────────────────────────────

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
})

// ── Verify connection (call on startup / test) ─

export async function verifyEmailConnection(): Promise<boolean> {
  try {
    await transporter.verify()
    if (process.env.NODE_ENV !== 'production') {
      console.log('✓ Nodemailer connected to Gmail')
    }
    return true
  } catch (error) {
    console.error('✗ Nodemailer connection failed:', error)
    return false
  }
}

// ── Send email ────────────────────────────────

interface SendEmailOptions {
  to: string
  subject: string
  html: string
  text?: string
}

export async function sendEmail({
  to,
  subject,
  html,
  text,
}: SendEmailOptions): Promise<{ success: boolean; messageId?: string; error?: unknown }> {
  try {
    const info = await transporter.sendMail({
      from: `Faraz Ahmad <${process.env.GMAIL_USER}>`,
      to,
      subject,
      text: text ?? html.replace(/<[^>]*>/g, ''),
      html,
    })
    if (process.env.NODE_ENV !== 'production') {
      console.log('Email sent:', info.messageId)
    }
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error('Failed to send email:', error)
    return { success: false, error }
  }
}

// ── Email Templates ───────────────────────────

/**
 * Admin notification email when someone submits the contact form
 */
export function buildAdminNotificationEmail(data: {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
}): string {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
      <div style="background: #0f172a; padding: 24px; border-radius: 8px 8px 0 0;">
        <h2 style="color: #f97316; margin: 0; font-size: 20px;">📬 New Contact Form Submission</h2>
      </div>

      <div style="padding: 24px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 8px 8px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-size: 14px; width: 80px;"><strong>Name</strong></td>
            <td style="padding: 8px 0; color: #0f172a; font-size: 14px;">${data.name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-size: 14px;"><strong>Email</strong></td>
            <td style="padding: 8px 0; font-size: 14px;">
              <a href="mailto:${data.email}" style="color: #f97316;">${data.email}</a>
            </td>
          </tr>
          ${data.phone ? `
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-size: 14px;"><strong>Phone</strong></td>
            <td style="padding: 8px 0; color: #0f172a; font-size: 14px;">${data.phone}</td>
          </tr>` : ''}
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-size: 14px;"><strong>Subject</strong></td>
            <td style="padding: 8px 0; color: #0f172a; font-size: 14px;">${data.subject}</td>
          </tr>
        </table>

        <div style="background: #f8fafc; border-left: 4px solid #f97316; padding: 16px; margin: 16px 0; border-radius: 0 8px 8px 0;">
          <p style="margin: 0 0 8px 0; color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Message</p>
          <p style="margin: 0; color: #0f172a; font-size: 14px; line-height: 1.7; white-space: pre-wrap;">${data.message
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')}</p>
        </div>

        <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0;">
          <a
            href="mailto:${data.email}?subject=Re: ${encodeURIComponent(data.subject)}"
            style="background: #f97316; color: white; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-size: 14px; font-weight: 500;"
          >
            Reply to ${data.name.split(' ')[0]}
          </a>
        </div>

        <p style="color: #94a3b8; font-size: 11px; margin-top: 24px; text-align: center;">
          Sent from your portfolio at iamfaraz.dev
        </p>
      </div>
    </div>
  `
}

/**
 * Confirmation email sent to the user after they submit the contact form
 */
export function buildUserConfirmationEmail(data: {
  name: string
  subject: string
  message: string
}): string {
  const firstName = data.name.split(' ')[0]

  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
      <div style="background: #0f172a; padding: 24px; border-radius: 8px 8px 0 0; text-align: center;">
        <h2 style="color: #f97316; margin: 0 0 8px 0; font-size: 20px;">Faraz Ahmad</h2>
        <p style="color: #94a3b8; margin: 0; font-size: 13px;">Full-Stack Developer & Designer</p>
      </div>

      <div style="padding: 32px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 8px 8px;">
        <h3 style="color: #0f172a; margin: 0 0 16px 0; font-size: 18px;">
          Thanks for reaching out, ${firstName}! 👋
        </h3>

        <p style="color: #475569; font-size: 14px; line-height: 1.7; margin: 0 0 16px 0;">
          I received your message and will get back to you as soon as possible — usually within 24 hours.
        </p>

        <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px; margin: 24px 0;">
          <p style="margin: 0 0 8px 0; color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Your Message</p>
          <p style="margin: 0 0 12px 0; font-weight: 600; color: #0f172a; font-size: 14px;">${data.subject}</p>
          <p style="margin: 0; color: #475569; font-size: 14px; line-height: 1.7; white-space: pre-wrap;">${data.message
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')}</p>
        </div>

        <p style="color: #475569; font-size: 14px; line-height: 1.7; margin: 0 0 24px 0;">
          In the meantime, feel free to check out my latest projects on the portfolio.
        </p>

        <a
          href="${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://iamfaraz.dev'}"
          style="background: #f97316; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-size: 14px; font-weight: 500;"
        >
          View Portfolio →
        </a>

        <hr style="margin: 32px 0; border: none; border-top: 1px solid #e2e8f0;">

        <p style="color: #475569; font-size: 14px; margin: 0 0 4px 0;">Best regards,</p>
        <p style="color: #0f172a; font-weight: 600; font-size: 14px; margin: 0;">Faraz Ahmad</p>
        <p style="color: #94a3b8; font-size: 12px; margin: 4px 0 0 0;">Full-Stack Developer & Designer</p>

        <p style="color: #cbd5e1; font-size: 11px; margin-top: 24px; text-align: center;">
          © ${new Date().getFullYear()} Faraz Ahmad · iamfaraz.dev
        </p>
      </div>
    </div>
  `
}

export default transporter
