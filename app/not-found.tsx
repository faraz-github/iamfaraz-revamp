import { LinkButton } from '@/components/ui/NavLink'
import { Box, Typography } from '@mui/material'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: '404 — Page Not Found' }

export default function NotFound() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#FFF7ED',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: { xs: '24px', md: '48px' },
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(17,24,39,0.10) 1px, transparent 0)`,
        backgroundSize: '32px 32px',
      }}
    >
      {/* Large 404 */}
      <Typography
        sx={{
          fontSize: { xs: '96px', md: '160px' },
          fontWeight: 300,
          lineHeight: 1,
          background: 'linear-gradient(to right, rgba(234,88,12,0.55), rgba(225,29,72,0.30))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          mb: 2,
          userSelect: 'none',
        }}
      >
        404
      </Typography>

      <Typography
        variant="h4"
        sx={{ color: '#111827', fontWeight: 500, mb: 1.5 }}
      >
        Page Not Found
      </Typography>

      <Typography
        variant="body1"
        sx={{ color: '#4B5563', maxWidth: 440, mb: 4 }}
      >
        The page you're looking for doesn't exist or has been moved. Let's get you back on track.
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
        <LinkButton
          href="/"
          variant="contained"
          size="large"
        >
          Go Home
        </LinkButton>
        <LinkButton
          href="/projects"
          variant="outlined"
          size="large"
        >
          View Projects
        </LinkButton>
      </Box>
    </Box>
  )
}
