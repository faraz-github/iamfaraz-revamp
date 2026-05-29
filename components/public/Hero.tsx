'use client'

import Link from 'next/link'
import { Box, Button, Typography } from '@mui/material'
import { ArrowForward, GitHub, LinkedIn } from '@mui/icons-material'
import dynamic from 'next/dynamic'
import { tokens } from '@/styles/tokens'
import type { PersonalContent } from '@/lib/types'

const WebGLBackdrop = dynamic(() => import('./WebGLBackdrop'), { ssr: false })
const ContourField  = dynamic(() => import('./ContourField'), { ssr: false })

interface HeroProps { personal: PersonalContent | null }

export default function Hero({ personal }: HeroProps) {
  const name        = personal?.name     ?? 'Faraz Ahmad'
  const title       = personal?.title    ?? 'Full-Stack Developer & Designer'
  const isAvailable = personal?.availability ?? true
  const github      = personal?.social_links?.github  ?? 'https://github.com'
  const linkedin    = personal?.social_links?.linkedin ?? 'https://linkedin.com'
  const words       = name.split(' ')
  const lastIdx     = words.length - 1

  return (
    <Box
      component="section"
      sx={{
        minHeight: { xs: '100vh', md: '100svh' },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: tokens.background,
      }}
    >
      <WebGLBackdrop opacity={0.5} />

      <Box aria-hidden sx={{
        position: 'absolute', top: 0, right: 0, bottom: 0, width: { xs: 0, lg: '40%' },
        background: 'radial-gradient(ellipse at 100% 50%, rgba(234,88,12,0.06) 0%, transparent 65%)',
        pointerEvents: 'none',
      }}/>

      {/* Desktop: full-bleed contour field. Spans the hero height, anchored to
          the right edge, lines emerging dense from the right and fading left
          (mask) so they dissolve before reaching the headline. */}
      <Box aria-hidden sx={{
        display: { xs: 'none', lg: 'block' },
        position: 'absolute', top: 0, bottom: 0, right: 0,
        width: '62%',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.55,
        WebkitMaskImage: 'linear-gradient(to left, #000 38%, rgba(0,0,0,0.5) 64%, transparent 88%)',
        maskImage: 'linear-gradient(to left, #000 38%, rgba(0,0,0,0.5) 64%, transparent 88%)',
        animation: 'revealFade 1200ms ease 600ms both',
      }}>
        <ContourField fit="fill" lineCount={17} width={900} height={1000} spread={0.92}/>
      </Box>

      <Box sx={{
        position: 'relative', zIndex: 1,
        maxWidth: 1280, mx: 'auto', width: '100%',
        px: { xs: 6, sm: 10, md: 16, lg: 20 },
        pt: { xs: 12, md: 0 }, pb: { xs: 10, md: 0 },
        mt: { xs: -6, md: -12, lg: -16 },
        display: 'grid',
        gridTemplateColumns: '1fr',
        alignItems: 'center',
      }}>
        <Box sx={{ position: 'relative', maxWidth: { lg: 640 } }}>
          {/* Mobile/tablet: contour as a faint backdrop, constrained to the
              upper-right around the headline so it never crosses the letters
              or bleeds into the subtitle / buttons below.
              Hidden on lg+ where the contour lives in its own column. */}
          <Box aria-hidden sx={{
            display: { xs: 'block', lg: 'none' },
            position: 'absolute',
            top: { xs: -56, sm: -48 },
            right: { xs: -48, sm: -10 },
            width: { xs: '92%', sm: '78%' },
            maxWidth: 460,
            height: { xs: 300, sm: 320 },
            overflow: 'hidden',
            opacity: 0.42,
            zIndex: 0,
            pointerEvents: 'none',
            // single radial mask centred upper-right: dense near the corner,
            // fading toward the text (left) and the lower clip edge. The orange
            // accent line lives in the dense right zone and dissolves before it
            // reaches the letters, so it adds contrast without hurting legibility.
            WebkitMaskImage:
              'radial-gradient(125% 135% at 100% 0%, #000 28%, rgba(0,0,0,0.5) 56%, transparent 80%)',
            maskImage:
              'radial-gradient(125% 135% at 100% 0%, #000 28%, rgba(0,0,0,0.5) 56%, transparent 80%)',
            animation: 'revealFade 1000ms ease 900ms both',
          }}>
            <ContourField lineCount={11} width={460} height={380} accentIndex={4}/>
          </Box>

          <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{
            display: 'inline-flex', alignItems: 'center', gap: 3,
            mb: { xs: 8, md: 10 },
            opacity: 0, animation: 'revealFade 500ms ease 100ms forwards',
          }}>
            {isAvailable && (
              <Box className="available-dot" sx={{
                width: 8, height: 8, borderRadius: '50%',
                backgroundColor: tokens.success, flexShrink: 0,
              }}/>
            )}
            <Typography sx={{
              fontSize: '11px', fontWeight: 500, letterSpacing: '2px',
              textTransform: 'uppercase',
              color: isAvailable ? tokens.success : tokens.textMuted,
            }}>
              {isAvailable ? 'Available for work' : 'Currently unavailable'}
            </Typography>
          </Box>

          <Box sx={{ mb: { xs: 8, md: 10 } }}>
            {words.map((word, i) => (
              <Box key={i} sx={{ overflow: 'hidden', lineHeight: { xs: 1.0, md: 0.96 } }}>
                <Box
                  component="span"
                  sx={{
                    display: 'block',
                    fontSize: { xs: '64px', sm: '88px', md: '112px', lg: '120px' },
                    fontWeight: 300,
                    lineHeight: { xs: 1.0, md: 0.96 },
                    letterSpacing: '-0.05em',
                    ...(i === lastIdx
                      ? {
                          background: 'linear-gradient(to right, ' + tokens.tertiary + ', ' + tokens.tertiaryDeep + ')',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }
                      : { color: tokens.textPrimary }),
                    transform: 'translateY(100%)',
                    animation: 'wordUp 800ms cubic-bezier(0.16, 1, 0.3, 1) ' + (200 + i * 120) + 'ms forwards',
                  }}
                >
                  {word}
                </Box>
              </Box>
            ))}
          </Box>

          <Box sx={{
            width: { xs: 40, md: 56 }, height: '1px', mb: 6,
            background: 'linear-gradient(to right, ' + tokens.primary + ', ' + tokens.tertiary + ')',
            opacity: 0, animation: 'revealFade 400ms ease 700ms forwards',
          }}/>

          <Typography sx={{
            fontSize: { xs: '16px', md: '18px' }, fontWeight: 400,
            color: tokens.textSecondary, lineHeight: '28px',
            mb: { xs: 10, md: 12 }, maxWidth: 480,
            opacity: 0, animation: 'revealFade 400ms ease 850ms forwards',
          }}>
            {title}
          </Typography>

          <Box sx={{
            display: 'flex', gap: 3, flexWrap: 'wrap', mb: { xs: 12, md: 14 },
            opacity: 0, animation: 'revealFade 400ms ease 1000ms forwards',
          }}>
            <Button component={Link} href="/projects" variant="contained" size="large" endIcon={<ArrowForward sx={{ fontSize: '16px !important' }}/>}>
              View My Work
            </Button>
            <Button component={Link} href="/contact" variant="outlined" size="large">
              Let&apos;s Talk
            </Button>
          </Box>

          <Box sx={{
            display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap',
            opacity: 0, animation: 'revealFade 400ms ease 1150ms forwards',
          }}>
            {[
              { href: github,   label: 'GitHub',   icon: <GitHub sx={{ fontSize: 14 }}/> },
              { href: linkedin, label: 'LinkedIn', icon: <LinkedIn sx={{ fontSize: 14 }}/> },
            ].map((s) => (
              <Box
                key={s.label}
                component="a"
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: 'inline-flex', alignItems: 'center', gap: 2,
                  color: tokens.textSecondary, fontSize: '14px', fontWeight: 400,
                  transition: 'color 150ms ease',
                  '&:hover': { color: tokens.textPrimary },
                }}
              >
                {s.icon} {s.label}
              </Box>
            ))}
            <Box sx={{ width: '1px', height: 14, backgroundColor: tokens.border, display: { xs: 'none', sm: 'block' } }}/>
            <Typography sx={{ color: tokens.textMuted, fontSize: '14px' }}>
              India · Remote
            </Typography>
          </Box>

          {/* Credibility strip — reworded, honest, anchors the lower-left.
              Grid: clean 2-up on phones (2+1), 3-across from sm up. */}
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, auto)', sm: 'repeat(3, auto)' },
            justifyContent: 'start',
            columnGap: { xs: 8, sm: 8, md: 12 }, rowGap: 6,
            mt: { xs: 8, md: 9 },
            opacity: 0, animation: 'revealFade 500ms ease 1300ms forwards',
          }}>
            {[
              { v: 'End-to-end', label: 'design, build & ship' },
              { v: 'Next.js · React', label: 'core stack' },
              { v: '3+ yrs', label: 'building for the web' },
            ].map((s) => (
              <Box key={s.label} sx={{ borderLeft: `1px solid ${tokens.border}`, pl: 5 }}>
                <Typography sx={{
                  fontWeight: 500, fontSize: '15px', color: tokens.textPrimary,
                  letterSpacing: '-0.01em', lineHeight: 1.2,
                }}>{s.v}</Typography>
                <Typography sx={{ color: tokens.textMuted, fontSize: '12px', mt: 1 }}>{s.label}</Typography>
              </Box>
            ))}
          </Box>
          </Box>
        </Box>
      </Box>

      <Box sx={{
        position: 'absolute', bottom: 24, left: 0, right: 0, zIndex: 1,
        maxWidth: 1280, mx: 'auto', width: '100%',
        px: { xs: 6, sm: 10, md: 16, lg: 20 },
        display: 'none',
        '@media (min-width: 900px) and (min-height: 760px)': { display: 'flex' },
        justifyContent: 'flex-end',
        alignItems: 'center', gap: 3,
        opacity: 0, animation: 'revealFade 400ms ease 1400ms forwards',
        pointerEvents: 'none',
      }}>
        <Typography sx={{ color: tokens.textMuted, fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase' }}>
          scroll to explore
        </Typography>
        <Box sx={{ width: 24, height: '1px', backgroundColor: tokens.borderStrong }}/>
      </Box>
    </Box>
  )
}
