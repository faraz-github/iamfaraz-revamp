'use client'

import { useState } from 'react'
import { Box, Typography, Breadcrumbs, Link as MuiLink } from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import Sidebar from './Sidebar'
import { tokens } from '@/styles/tokens'

interface AdminLayoutProps {
  children: React.ReactNode
  title?: string
  breadcrumbs?: { label: string; href?: string }[]
}

export default function AdminLayout({ children, title, breadcrumbs }: AdminLayoutProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: tokens.background }}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)}/>

      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
        {/* Topbar */}
        <Box sx={{
          height: 72,
          borderBottom: '1px solid ' + tokens.border,
          px: { xs: 5, md: 8 },
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexShrink: 0,
          backgroundColor: 'rgba(255,247,237,0.78)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          position: 'sticky', top: 0, zIndex: 10,
        }}>
          <Box>
            {breadcrumbs?.length ? (
              <Breadcrumbs separator={<NavigateNext sx={{ fontSize: 14, color: tokens.textDisabled }}/>}>
                <MuiLink href="/dashboard" sx={{ color: tokens.textMuted, fontSize: '13px', textDecoration: 'none', '&:hover': { color: tokens.textPrimary } }}>
                  Dashboard
                </MuiLink>
                {breadcrumbs.map((crumb, i) =>
                  crumb.href && i < breadcrumbs.length - 1 ? (
                    <MuiLink key={i} href={crumb.href} sx={{ color: tokens.textMuted, fontSize: '13px', textDecoration: 'none', '&:hover': { color: tokens.textPrimary } }}>
                      {crumb.label}
                    </MuiLink>
                  ) : (
                    <Typography key={i} sx={{ color: tokens.textPrimary, fontSize: '13px', fontWeight: 500 }}>
                      {crumb.label}
                    </Typography>
                  )
                )}
              </Breadcrumbs>
            ) : title ? (
              <Typography sx={{ color: tokens.textPrimary, fontWeight: 500, fontSize: '14px' }}>{title}</Typography>
            ) : null}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box className="available-dot" sx={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: tokens.success }}/>
            <Typography sx={{ color: tokens.textMuted, fontSize: '12px' }}>Live</Typography>
          </Box>
        </Box>

        {/* Page */}
        <Box sx={{ flex: 1, p: { xs: 6, md: 10 }, overflow: 'auto' }}>
          {children}
        </Box>
      </Box>
    </Box>
  )
}
