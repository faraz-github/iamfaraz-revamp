'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  Box, Typography, List, ListItem, ListItemButton,
  ListItemIcon, ListItemText, Divider, IconButton, Tooltip,
} from '@mui/material'
import {
  Dashboard, Folder, FormatQuote, Code, InfoOutlined,
  Person, Mail, Logout, Menu, ChevronLeft,
} from '@mui/icons-material'
import { tokens } from '@/styles/tokens'

const navItems = [
  { label: 'Dashboard',     href: '/dashboard',                    icon: <Dashboard fontSize="small"/> },
  { label: 'Projects',      href: '/dashboard/projects',           icon: <Folder fontSize="small"/> },
  { label: 'Testimonials',  href: '/dashboard/testimonials',       icon: <FormatQuote fontSize="small"/> },
  { label: 'Skills',        href: '/dashboard/skills',             icon: <Code fontSize="small"/> },
  { label: 'About',         href: '/dashboard/about',              icon: <InfoOutlined fontSize="small"/> },
  { label: 'Personal Info', href: '/dashboard/personal',           icon: <Person fontSize="small"/> },
  { label: 'Contacts',      href: '/dashboard/contacts',           icon: <Mail fontSize="small"/> },
]

interface SidebarProps { collapsed?: boolean; onToggle?: () => void }

export default function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  const pathname = usePathname()
  const router   = useRouter()

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
    router.refresh()
  }

  const isActive = (href: string) =>
    href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(href)

  return (
    <Box sx={{
      width: collapsed ? 64 : 240,
      minHeight: '100vh',
      backgroundColor: tokens.surface,
      borderRight: '1px solid ' + tokens.border,
      display: 'flex', flexDirection: 'column',
      transition: 'width 200ms ease',
      flexShrink: 0,
      position: 'sticky', top: 0,
      overflowX: 'hidden',
    }}>
      {/* Header — fixed 72px to match the topbar height exactly, so the two
          bottom borders line up whether the sidebar is expanded or collapsed. */}
      <Box sx={{
        px: collapsed ? 2 : 5,
        height: 72, flexShrink: 0,
        display: 'flex', alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'space-between',
        borderBottom: '1px solid ' + tokens.border,
      }}>
        {!collapsed && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Box sx={{
              width: 30, height: 30, backgroundColor: tokens.surfaceDark,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 600, fontSize: '12px', color: tokens.textOnDark, flexShrink: 0,
              letterSpacing: '-0.02em',
            }}>FA</Box>
            <Box>
              <Typography sx={{ color: tokens.textPrimary, fontSize: '14px', fontWeight: 500, lineHeight: 1.2, letterSpacing: '-0.01em' }}>Faraz Ahmad</Typography>
              <Typography sx={{ color: tokens.textMuted, fontSize: '11px', mt: 0.25 }}>Admin</Typography>
            </Box>
          </Box>
        )}
        <IconButton onClick={onToggle} size="small" sx={{ color: tokens.textMuted, borderRadius: 0, '&:hover': { color: tokens.textPrimary, backgroundColor: 'rgba(17,24,39,0.04)' } }}>
          {collapsed ? <Menu sx={{ fontSize: 18 }}/> : <ChevronLeft sx={{ fontSize: 18 }}/>}
        </IconButton>
      </Box>

      {/* Nav links */}
      <List sx={{ px: collapsed ? 1.5 : 3, py: 4, flexGrow: 1 }} component="nav">
        {navItems.map((item) => {
          const active = isActive(item.href)
          return (
            <ListItem key={item.href} disablePadding sx={{ mb: 0.5 }}>
              <Tooltip title={collapsed ? item.label : ''} placement="right">
                <ListItemButton
                  component={Link} href={item.href}
                  sx={{
                    borderRadius: 0,
                    px: 3, py: 2.5,
                    minHeight: 40,
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    backgroundColor: active ? 'rgba(17,24,39,0.05)' : 'transparent',
                    '&:hover': { backgroundColor: 'rgba(17,24,39,0.04)' },
                  }}
                >
                  <ListItemIcon sx={{
                    color: active ? tokens.textPrimary : tokens.textMuted,
                    minWidth: collapsed ? 0 : 32,
                    '& .MuiSvgIcon-root': { fontSize: '16px' },
                  }}>
                    {item.icon}
                  </ListItemIcon>
                  {!collapsed && (
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        sx: {
                          color: active ? tokens.textPrimary : tokens.textSecondary,
                          fontSize: '13px',
                          fontWeight: active ? 500 : 400,
                        },
                      }}
                    />
                  )}
                  {!collapsed && active && (
                    <Box sx={{ width: 4, height: 4, backgroundColor: tokens.tertiary }}/>
                  )}
                </ListItemButton>
              </Tooltip>
            </ListItem>
          )
        })}
      </List>

      <Divider sx={{ borderColor: tokens.border, mx: 3 }}/>

      {/* Logout */}
      <Box sx={{ px: collapsed ? 1.5 : 3, py: 4 }}>
        <Tooltip title={collapsed ? 'Logout' : ''} placement="right">
          <ListItemButton onClick={handleLogout} sx={{
            borderRadius: 0, px: 3, py: 2.5, minHeight: 40,
            justifyContent: collapsed ? 'center' : 'flex-start',
            '&:hover': { backgroundColor: 'rgba(220,38,38,0.06)' },
          }}>
            <ListItemIcon sx={{ color: tokens.textMuted, minWidth: collapsed ? 0 : 32, '& .MuiSvgIcon-root': { fontSize: '16px' } }}>
              <Logout fontSize="small"/>
            </ListItemIcon>
            {!collapsed && (
              <ListItemText primary="Logout" primaryTypographyProps={{
                sx: { color: tokens.textSecondary, fontSize: '13px' },
              }}/>
            )}
          </ListItemButton>
        </Tooltip>
      </Box>
    </Box>
  )
}
