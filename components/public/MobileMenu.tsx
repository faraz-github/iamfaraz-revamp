'use client'

import Link from 'next/link'
import {
  Drawer, Box, IconButton, Typography,
  List, ListItem, ListItemButton, ListItemText, Divider,
} from '@mui/material'
import { Close, GitHub, LinkedIn } from '@mui/icons-material'
import { tokens } from '@/styles/tokens'

interface NavLink { label: string; href: string }
interface MobileMenuProps {
  open: boolean
  onClose: () => void
  currentPath: string
  navLinks: NavLink[]
}

export default function MobileMenu({ open, onClose, currentPath, navLinks }: MobileMenuProps) {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 320 },
          backgroundColor: tokens.background,
          backgroundImage: 'none',
          borderLeft: '1px solid ' + tokens.border,
        },
      }}
    >
      <Box sx={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        px: 6, py: 5, borderBottom: '1px solid ' + tokens.border,
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Box sx={{
            width: 28, height: 28, backgroundColor: tokens.surfaceDark,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 600, fontSize: '11px', color: tokens.textOnDark,
            letterSpacing: '-0.02em',
          }}>
            FA
          </Box>
          <Typography sx={{ fontWeight: 500, color: tokens.textPrimary, fontSize: '15px', letterSpacing: '-0.01em' }}>
            Faraz Ahmad
          </Typography>
        </Box>
        <IconButton onClick={onClose} sx={{ color: tokens.textSecondary }} aria-label="Close menu">
          <Close sx={{ fontSize: 20 }}/>
        </IconButton>
      </Box>

      <List sx={{ px: 4, pt: 4 }} component="nav">
        {navLinks.map((link) => {
          const active = link.href === '/' ? currentPath === '/' : currentPath.startsWith(link.href)
          return (
            <ListItem key={link.href} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                component={Link}
                href={link.href}
                onClick={onClose}
                sx={{
                  py: 2.5, px: 4, borderRadius: 0,
                  backgroundColor: active ? 'rgba(17,24,39,0.04)' : 'transparent',
                  '&:hover': { backgroundColor: 'rgba(17,24,39,0.04)' },
                }}
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    sx: {
                      color: active ? tokens.textPrimary : tokens.textSecondary,
                      fontSize: '16px',
                      fontWeight: active ? 500 : 400,
                    },
                  }}
                />
                {active && <Box sx={{ width: 4, height: 4, backgroundColor: tokens.tertiary }}/>}
              </ListItemButton>
            </ListItem>
          )
        })}
      </List>

      <Divider sx={{ mx: 4, my: 4, borderColor: tokens.border }}/>

      <Box sx={{ px: 6 }}>
        <Typography sx={{
          color: tokens.textMuted, fontSize: '11px', mb: 4,
          letterSpacing: '2px', textTransform: 'uppercase',
        }}>
          Find me online
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          {[
            { label: 'GitHub',   href: 'https://github.com',  icon: <GitHub   sx={{ fontSize: 16 }}/> },
            { label: 'LinkedIn', href: 'https://linkedin.com', icon: <LinkedIn sx={{ fontSize: 16 }}/> },
          ].map((s) => (
            <Box
              key={s.label}
              component="a"
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                width: 36, height: 36,
                border: '1px solid ' + tokens.border,
                backgroundColor: tokens.surface,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: tokens.textSecondary, transition: 'all 150ms ease',
                '&:hover': { color: tokens.textPrimary, borderColor: tokens.borderStrong },
              }}
            >
              {s.icon}
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={{ mt: 'auto', px: 6, pb: 8, pt: 8 }}>
        <Box
          component={Link}
          href="/contact"
          onClick={onClose}
          sx={{
            display: 'block',
            backgroundColor: tokens.surfaceDark, color: tokens.textOnDark,
            textAlign: 'center', py: 3.5,
            fontWeight: 500, fontSize: '14px', textDecoration: 'none',
            transition: 'background-color 150ms ease',
            '&:hover': { backgroundColor: '#000000' },
          }}
        >
          Hire Me
        </Box>
      </Box>
    </Drawer>
  )
}
