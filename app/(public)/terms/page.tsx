import type { Metadata } from 'next'
import { Box, Typography } from '@mui/material'

export const metadata: Metadata = {
  title: 'Terms of Service',
  robots: { index: false },
}

export default function TermsPage() {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#FFF7ED', pt: { xs: 8, md: 12 }, pb: { xs: 10, md: 16 }, px: { xs: 2, md: 4 } }}>
      <Box sx={{ maxWidth: 760, mx: 'auto', backgroundColor: '#FFFFFF', border: '1px solid rgba(17,24,39,0.08)', borderRadius: 0, p: { xs: 3, md: 6 } }}>
        <Typography variant="overline" sx={{ color: '#EA580C', display: 'block', mb: 1.5 }}>Legal</Typography>
        <Typography component="h1" variant="h3" sx={{ color: '#111827', mb: 1.5, fontSize: { xs: '26px', md: '32px' } }}>Terms of Service</Typography>
        <Typography variant="caption" sx={{ color: '#6B7280', display: 'block', mb: 5 }}>Last updated: January 2025</Typography>
        <Box sx={{ '& h2': { color: '#111827', fontSize: '18px', fontWeight: 500, mt: 4, mb: 1.5 }, '& p': { color: '#4B5563', fontSize: '15px', lineHeight: 1.8, mb: 2 }, '& ul': { color: '#4B5563', fontSize: '15px', lineHeight: 1.8, mb: 2, pl: 3 }, '& li': { mb: 0.75 } }}>
          <p>By accessing iamfaraz.dev you agree to these terms. Please read them carefully.</p>
          <h2>Use of Website</h2>
          <p>This website is a personal portfolio. You may view content for personal, non-commercial purposes. You may not copy, redistribute, or republish any content without permission.</p>
          <h2>Intellectual Property</h2>
          <p>All content on this site — including text, images, code samples, and design — is owned by Faraz Ahmad unless stated otherwise. Project work shown belongs to respective clients.</p>
          <h2>Contact Form</h2>
          <p>By submitting the contact form you consent to being contacted in relation to your enquiry. You must not submit spam, abusive content, or false information.</p>
          <h2>Disclaimer</h2>
          <p>This website is provided &quot;as is&quot; without warranties of any kind. I am not liable for any damages arising from the use of this website.</p>
          <h2>Changes</h2>
          <p>These terms may be updated at any time. Continued use of the website constitutes acceptance of the updated terms.</p>
          <h2>Contact</h2>
          <p>Questions? Email <a href="mailto:hello@iamfaraz.dev" style={{ color: '#EA580C' }}>hello@iamfaraz.dev</a>.</p>
        </Box>
      </Box>
    </Box>
  )
}
