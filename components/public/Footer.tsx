'use client'

import Link from 'next/link'
import { Box, Typography, IconButton } from '@mui/material'
import { GitHub, LinkedIn, Twitter, Email } from '@mui/icons-material'
import Container from '@/components/ui/Container'
import { tokens } from '@/styles/tokens'

const socials = [
  { label: 'GitHub',   href: 'https://github.com',         icon: <GitHub   fontSize="small"/> },
  { label: 'LinkedIn', href: 'https://linkedin.com',       icon: <LinkedIn fontSize="small"/> },
  { label: 'Twitter',  href: 'https://twitter.com',        icon: <Twitter  fontSize="small"/> },
  { label: 'Email',    href: 'mailto:hello@iamfaraz.dev',  icon: <Email    fontSize="small"/> },
]

const pages = [
  { label: 'Home',     href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact',  href: '/contact' },
  { label: 'Privacy',  href: '/privacy' },
  { label: 'Terms',    href: '/terms' },
]

export default function Footer() {
  return (
    <Box component="footer" sx={{
      backgroundColor: tokens.surfaceDark,
      color: tokens.textOnDark,
      pt: { xs: 16, md: 20 },
      pb: { xs: 14, md: 18 },
    }}>
      <Container>
        <Box sx={{
          display: 'flex', flexDirection: { xs: 'column', md: 'row' },
          alignItems: { md: 'center' }, justifyContent: 'space-between',
          gap: 14, mb: 18,
        }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 4, mb: 5 }}>
              <Box sx={{
                width: 32, height: 32, backgroundColor: tokens.textOnDark,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 600, fontSize: '13px', color: tokens.surfaceDark,
                letterSpacing: '-0.02em',
              }}>
                FA
              </Box>
              <Typography sx={{ fontWeight: 500, color: tokens.textOnDark, fontSize: '16px', letterSpacing: '-0.01em' }}>
                Faraz Ahmad
              </Typography>
            </Box>
            <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontSize: '14px', lineHeight: '20px' }}>
              I design it. I build it. I ship it.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {pages.map((p) => (
              <Box key={p.href} component={Link} href={p.href} sx={{
                color: 'rgba(255,255,255,0.55)', fontSize: '14px',
                textDecoration: 'none', transition: 'color 150ms ease',
                '&:hover': { color: tokens.textOnDark },
              }}>
                {p.label}
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{
          borderTop: '1px solid rgba(255,255,255,0.08)', pt: 10,
          display: 'flex', flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { sm: 'center' }, justifyContent: 'space-between', gap: 6,
        }}>
          <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>
            © {new Date().getFullYear()} Faraz Ahmad. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {socials.map((s) => (
              <IconButton key={s.label} component="a" href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer" aria-label={s.label} size="small"
                sx={{
                  color: 'rgba(255,255,255,0.70)', borderRadius: 0,
                  transition: 'color 150ms ease, background-color 150ms ease',
                  '&:hover': { color: tokens.textOnDark, backgroundColor: 'rgba(255,255,255,0.06)' },
                }}>
                {s.icon}
              </IconButton>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  )
}