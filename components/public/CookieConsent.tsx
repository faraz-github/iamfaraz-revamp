'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Box, Button, Typography, Slide } from '@mui/material'
import { Cookie } from '@mui/icons-material'
import GlassShell from '@/components/ui/GlassShell'
import { tokens } from '@/styles/tokens'

const COOKIE_KEY = 'cookie_consent'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_KEY)
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const accept  = () => { localStorage.setItem(COOKIE_KEY, 'accepted'); setVisible(false) }
  const decline = () => { localStorage.setItem(COOKIE_KEY, 'declined'); setVisible(false) }

  if (!visible) return null

  return (
    <Slide direction="up" in={visible} mountOnEnter unmountOnExit>
      <Box
        role="dialog"
        aria-label="Cookie consent"
        sx={{
          position: 'fixed',
          bottom: { xs: 0, sm: 24 },
          left:   { xs: 0, sm: 24 },
          right:  { xs: 0, sm: 'auto' },
          zIndex: 9999,
          maxWidth: { sm: 420 },
        }}
      >
        <GlassShell>
          <Box sx={{ p: 6 }}>
            <Box sx={{ display: 'flex', gap: 3, mb: 3, alignItems: 'flex-start' }}>
              <Cookie sx={{ color: tokens.tertiary, mt: 0.4, flexShrink: 0, fontSize: 20 }}/>
              <Typography sx={{ color: tokens.textPrimary, fontWeight: 500, fontSize: '15px' }}>
                This site uses cookies
              </Typography>
            </Box>
            <Typography sx={{ color: tokens.textSecondary, fontSize: '13px', lineHeight: 1.65, mb: 5 }}>
              I use essential cookies to make this site work. Click &quot;Accept&quot; to allow analytics
              cookies that help me improve the experience.{' '}
              <Box component={Link} href="/cookies" sx={{
                color: tokens.tertiary,
                borderBottom: '1px solid ' + tokens.tertiary,
                '&:hover': { color: tokens.tertiaryDeep, borderBottomColor: tokens.tertiaryDeep },
              }}>
                Cookie Policy
              </Box>
            </Typography>
            <Box sx={{ display: 'flex', gap: 3 }}>
              <Button variant="contained" size="small" onClick={accept} sx={{ flex: 1 }}>
                Accept All
              </Button>
              <Button variant="outlined" size="small" onClick={decline} sx={{ flex: 1 }}>
                Decline
              </Button>
            </Box>
          </Box>
        </GlassShell>
      </Box>
    </Slide>
  )
}
