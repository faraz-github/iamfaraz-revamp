'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AppBar, Box, Toolbar, Button, IconButton, Typography, useScrollTrigger } from '@mui/material'
import { Menu as MenuIcon } from '@mui/icons-material'
import MobileMenu from './MobileMenu'
import { tokens } from '@/styles/tokens'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
]

export default function Navigation() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 40 })

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: scrolled ? 'rgba(255, 247, 237, 0.78)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid ' + tokens.border : '1px solid transparent',
          color: tokens.textPrimary,
          transition: 'background-color 300ms ease, backdrop-filter 300ms ease, border-color 300ms ease',
        }}
      >
        <Toolbar
          disableGutters
          sx={{
            maxWidth: 1280, width: '100%', mx: 'auto',
            px: { xs: 6, sm: 10, md: 16, lg: 20 },
            minHeight: { xs: 60, md: 72 },
          }}
        >
          <Box component={Link} href="/" sx={{
            display: 'flex', alignItems: 'center', gap: 3,
            textDecoration: 'none', flexGrow: { xs: 1, md: 0 },
          }}>
            <Box sx={{
              width: 30, height: 30,
              backgroundColor: tokens.surfaceDark,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 600, fontSize: '12px', color: tokens.textOnDark, flexShrink: 0,
              letterSpacing: '-0.02em',
            }}>
              FA
            </Box>
            <Typography sx={{
              fontWeight: 500, fontSize: '15px', color: tokens.textPrimary,
              letterSpacing: '-0.01em',
              display: { xs: 'none', sm: 'block' },
            }}>
              Faraz Ahmad
            </Typography>
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0, ml: 'auto' }}>
            {navLinks.map((l) => {
              const active = l.href === '/' ? pathname === '/' : pathname.startsWith(l.href)
              return (
                <Button
                  key={l.href}
                  component={Link}
                  href={l.href}
                  sx={{
                    color: active ? tokens.textPrimary : tokens.textSecondary,
                    fontWeight: active ? 500 : 400,
                    fontSize: '14px',
                    px: 4, py: 2,
                    minHeight: 'auto',
                    transition: 'color 150ms ease',
                    position: 'relative',
                    '&:hover': { color: tokens.textPrimary, backgroundColor: 'transparent' },
                    '&::after': active ? {
                      content: '""', position: 'absolute',
                      bottom: 6, left: '50%', transform: 'translateX(-50%)',
                      width: 4, height: 4,
                      backgroundColor: tokens.tertiary,
                    } : {},
                  }}
                >
                  {l.label}
                </Button>
              )
            })}
            <Box sx={{ ml: 4 }}>
              <Button component={Link} href="/contact" variant="contained" size="small">
                Hire Me
              </Button>
            </Box>
          </Box>

          <IconButton
            onClick={() => setMobileOpen(true)}
            sx={{ display: { xs: 'flex', md: 'none' }, color: tokens.textPrimary }}
            aria-label="Open menu"
          >
            <MenuIcon/>
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box sx={{ minHeight: { xs: 60, md: 72 } }}/>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        currentPath={pathname}
        navLinks={navLinks}
      />
    </>
  )
}
