'use client'

import Link from 'next/link'
import { Box, Button, Typography } from '@mui/material'
import { ArrowForward } from '@mui/icons-material'
import ScrollReveal from './ScrollReveal'
import Container from '@/components/ui/Container'
import { tokens } from '@/styles/tokens'

export default function ContactCTA() {
  return (
    <Box component="section" sx={{
      py: { xs: 28, md: 44 },
      backgroundColor: tokens.background,
      borderTop: '1px solid ' + tokens.border,
      position: 'relative', overflow: 'hidden',
    }}>
      <Box aria-hidden sx={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, ' + tokens.tertiary + ', transparent)',
        opacity: 0.45,
      }}/>

      <Container>
        <ScrollReveal>
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1fr auto' },
            gap: 16, alignItems: 'flex-end',
          }}>
            <Box>
              <Typography variant="overline" sx={{ display: 'block', mb: 6 }}>Work with me</Typography>
              <Typography component="h2" sx={{
                fontSize: { xs: '52px', sm: '72px', md: '96px' },
                fontWeight: 300, lineHeight: 0.96,
                letterSpacing: '-0.05em',
                color: tokens.textPrimary, mb: 14,
              }}>
                Have an idea?
                <br/>
                <Box component="span" sx={{
                  background: 'linear-gradient(to right, ' + tokens.tertiary + ', ' + tokens.tertiaryDeep + ')',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  Let&apos;s ship it.
                </Box>
              </Typography>

              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <Button component={Link} href="/contact" variant="contained" size="large" endIcon={<ArrowForward sx={{ fontSize: '16px !important' }}/>}>
                  Start a Project
                </Button>
                <Button component="a" href="mailto:hello@iamfaraz.dev" variant="outlined" size="large">
                  hello@iamfaraz.dev
                </Button>
              </Box>
            </Box>

            <Box sx={{
              display: { xs: 'flex', lg: 'grid' },
              gridTemplateColumns: '1fr 1fr',
              gap: 10, flexWrap: 'wrap',
            }}>
              {[
                { v: '2–4', unit: 'weeks', label: 'avg. launch' },
                { v: '24h',  unit: '',     label: 'response time' },
                { v: '∞',   unit: '',     label: 'revisions' },
                { v: '100%', unit: '',     label: 'client satisfaction' },
              ].map((s) => (
                <Box key={s.label}>
                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5 }}>
                    <Typography sx={{
                      fontWeight: 300,
                      fontSize: s.v === '∞' ? '44px' : '36px',
                      color: tokens.textPrimary,
                      lineHeight: 1, letterSpacing: '-0.04em',
                      // the ∞ glyph sits high on the baseline; nudge it down a
                      // touch so it aligns with the numeric stats beside it.
                      transform: s.v === '∞' ? 'translateY(3px)' : 'none',
                      display: 'inline-block',
                    }}>{s.v}</Typography>
                    {s.unit && <Typography sx={{ color: tokens.textMuted, fontSize: '13px' }}>{s.unit}</Typography>}
                  </Box>
                  <Typography sx={{ color: tokens.textSecondary, fontSize: '12px', mt: 1.5 }}>{s.label}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </ScrollReveal>
      </Container>
    </Box>
  )
}