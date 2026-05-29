'use client'

import Link from 'next/link'
import { Breadcrumbs as MuiBreadcrumbs, Typography, Box } from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import { tokens } from '@/styles/tokens'

interface BreadcrumbItem { label: string; href?: string }
interface BreadcrumbsProps { items: BreadcrumbItem[] }

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <Box sx={{ mb: 8 }}>
      <MuiBreadcrumbs separator={<NavigateNext sx={{ fontSize: 14, color: tokens.textDisabled }}/>} aria-label="breadcrumb">
        <Box component={Link} href="/" sx={{
          color: tokens.textMuted, fontSize: '13px', textDecoration: 'none',
          transition: 'color 150ms ease', '&:hover': { color: tokens.textPrimary },
        }}>
          Home
        </Box>
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          if (isLast || !item.href) {
            return (
              <Typography key={index} sx={{ color: tokens.textPrimary, fontSize: '13px', fontWeight: 500 }}>
                {item.label}
              </Typography>
            )
          }
          return (
            <Box key={index} component={Link} href={item.href} sx={{
              color: tokens.textMuted, fontSize: '13px', textDecoration: 'none',
              transition: 'color 150ms ease', '&:hover': { color: tokens.textPrimary },
            }}>
              {item.label}
            </Box>
          )
        })}
      </MuiBreadcrumbs>
    </Box>
  )
}