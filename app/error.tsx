'use client'

import { useEffect } from 'react'
import { Box, Button, Typography } from '@mui/material'
import { ErrorOutline } from '@mui/icons-material'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Global error:', error)
  }, [error])

  return (
    <html lang="en">
      <body style={{ margin: 0, backgroundColor: '#FFF7ED' }}>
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
          }}
        >
          <Box
            sx={{
              width: 72,
              height: 72,
              borderRadius: 0,
              backgroundColor: 'rgba(220,38,38,0.08)',
              border: '1px solid rgba(220,38,38,0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 3,
            }}
          >
            <ErrorOutline sx={{ color: '#DC2626', fontSize: 36 }} />
          </Box>

          <Typography variant="h4" sx={{ color: '#111827', fontWeight: 500, mb: 1.5 }}>
            Something went wrong
          </Typography>

          <Typography
            variant="body1"
            sx={{ color: '#4B5563', maxWidth: 440, mb: 4 }}
          >
            An unexpected error occurred. This has been logged. Please try again or return home.
          </Typography>

          {error.digest && (
            <Typography variant="caption" sx={{ color: '#6B7280', mb: 3, display: 'block' }}>
              Error ID: {error.digest}
            </Typography>
          )}

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Button variant="contained" size="large" onClick={reset}>
              Try Again
            </Button>
            <Button variant="outlined" size="large" onClick={() => (window.location.href = '/')}>
              Go Home
            </Button>
          </Box>
        </Box>
      </body>
    </html>
  )
}
