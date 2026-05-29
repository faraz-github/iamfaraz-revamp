import type { Metadata } from 'next'
import { Box, Typography } from '@mui/material'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  robots: { index: false },
}

export default function CookiesPage() {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#FFF7ED', pt: { xs: 8, md: 12 }, pb: { xs: 10, md: 16 }, px: { xs: 2, md: 4 } }}>
      <Box sx={{ maxWidth: 760, mx: 'auto', backgroundColor: '#FFFFFF', border: '1px solid rgba(17,24,39,0.08)', borderRadius: 0, p: { xs: 3, md: 6 } }}>
        <Typography variant="overline" sx={{ color: '#EA580C', display: 'block', mb: 1.5 }}>Legal</Typography>
        <Typography component="h1" variant="h3" sx={{ color: '#111827', mb: 1.5, fontSize: { xs: '26px', md: '32px' } }}>Cookie Policy</Typography>
        <Typography variant="caption" sx={{ color: '#6B7280', display: 'block', mb: 5 }}>Last updated: January 2025</Typography>
        <Box sx={{ '& h2': { color: '#111827', fontSize: '18px', fontWeight: 500, mt: 4, mb: 1.5 }, '& p': { color: '#4B5563', fontSize: '15px', lineHeight: 1.8, mb: 2 }, '& table': { width: '100%', borderCollapse: 'collapse', mb: 2 }, '& th, & td': { padding: '10px 12px', textAlign: 'left', borderBottom: '1px solid rgba(17,24,39,0.08)', color: '#4B5563', fontSize: '14px' }, '& th': { color: '#111827', fontWeight: 600 } }}>
          <p>This policy explains how iamfaraz.dev uses cookies and similar technologies.</p>
          <h2>What Are Cookies?</h2>
          <p>Cookies are small text files stored on your device that help websites remember information about your visit.</p>
          <h2>Cookies I Use</h2>
          <p>This site uses only one essential cookie, and it is set exclusively for the site administrator. Regular visitors browsing the site are not given any cookies, and no analytics or tracking cookies are used.</p>
          <table>
            <thead><tr><th>Cookie</th><th>Purpose</th><th>Duration</th></tr></thead>
            <tbody>
              <tr><td>admin_token</td><td>Admin authentication (admin only)</td><td>7 days</td></tr>
            </tbody>
          </table>
          <h2>Managing Cookies</h2>
          <p>You can control cookies through your browser settings. Since the only cookie used is essential for admin sign-in, disabling it will not affect normal browsing of the site.</p>
          <h2>Contact</h2>
          <p>Questions? Email <a href="mailto:hello@iamfaraz.dev" style={{ color: '#EA580C' }}>hello@iamfaraz.dev</a>.</p>
        </Box>
      </Box>
    </Box>
  )
}
