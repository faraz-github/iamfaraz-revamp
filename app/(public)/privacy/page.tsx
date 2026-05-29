import type { Metadata } from 'next'
import { Box, Typography } from '@mui/material'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for iamfaraz.dev — how your data is collected and used.',
  robots: { index: false },
}

function LegalLayout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#FFF7ED',
        pt: { xs: 8, md: 12 },
        pb: { xs: 10, md: 16 },
        px: { xs: 2, md: 4 },
      }}
    >
      <Box
        sx={{
          maxWidth: 760,
          mx: 'auto',
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(17,24,39,0.08)',
          borderRadius: 0,
          p: { xs: 3, md: 6 },
        }}
      >
        <Typography variant="overline" sx={{ color: '#EA580C', display: 'block', mb: 1.5 }}>
          Legal
        </Typography>
        <Typography
          component="h1"
          variant="h3"
          sx={{ color: '#111827', mb: 1.5, fontSize: { xs: '26px', md: '32px' } }}
        >
          {title}
        </Typography>
        <Typography variant="caption" sx={{ color: '#6B7280', display: 'block', mb: 5 }}>
          Last updated: January 2025
        </Typography>

        <Box
          sx={{
            '& h2': {
              color: '#111827',
              fontSize: '18px',
              fontWeight: 500,
              mt: 4,
              mb: 1.5,
            },
            '& p': {
              color: '#4B5563',
              fontSize: '15px',
              lineHeight: 1.8,
              mb: 2,
            },
            '& ul': {
              color: '#4B5563',
              fontSize: '15px',
              lineHeight: 1.8,
              mb: 2,
              pl: 3,
            },
            '& li': { mb: 0.75 },
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  )
}

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>
        This Privacy Policy explains how Faraz Ahmad (&quot;I&quot;, &quot;me&quot;) collects,
        uses, and protects information when you visit iamfaraz.dev (&quot;the website&quot;).
      </p>

      <h2>Information I Collect</h2>
      <p>When you use the contact form, I collect:</p>
      <ul>
        <li>Your name and email address</li>
        <li>Your phone number (if provided)</li>
        <li>The content of your message</li>
      </ul>
      <p>
        I also collect standard server logs including IP addresses and browser information for
        security and performance monitoring purposes.
      </p>

      <h2>How I Use Your Information</h2>
      <ul>
        <li>To respond to your enquiries and messages</li>
        <li>To improve the website experience</li>
        <li>To monitor for spam and abuse</li>
      </ul>
      <p>I do not sell, rent, or share your personal information with third parties for marketing.</p>

      <h2>Data Storage</h2>
      <p>
        Contact form submissions are stored securely in a PostgreSQL database hosted by Supabase.
        Email confirmations are sent via Gmail. Data is retained for up to 12 months.
      </p>

      <h2>Cookies</h2>
      <p>
        This website uses only a single essential cookie for admin authentication. It does not use
        any analytics or tracking cookies. See the{' '}
        <a href="/cookies" style={{ color: '#EA580C' }}>Cookie Policy</a> for details.
      </p>

      <h2>Your Rights</h2>
      <p>You have the right to request access to, correction of, or deletion of your personal data. Contact me at{' '}
        <a href="mailto:hello@iamfaraz.dev" style={{ color: '#EA580C' }}>hello@iamfaraz.dev</a>.
      </p>

      <h2>Contact</h2>
      <p>
        For privacy-related questions, contact{' '}
        <a href="mailto:hello@iamfaraz.dev" style={{ color: '#EA580C' }}>hello@iamfaraz.dev</a>.
      </p>
    </LegalLayout>
  )
}
