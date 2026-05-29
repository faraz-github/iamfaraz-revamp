'use client'

import Link from 'next/link'
import { Box, Button, Typography } from '@mui/material'
import { InboxOutlined, FolderOpenOutlined, SearchOffOutlined } from '@mui/icons-material'

type EmptyVariant = 'projects' | 'contacts' | 'generic' | 'search'

const VARIANTS = {
  projects: {
    icon: <FolderOpenOutlined sx={{ fontSize: 48, color: '#9CA3AF' }} />,
    title: 'No projects yet',
    description: 'Projects will appear here once added through the admin panel.',
    cta: null,
  },
  contacts: {
    icon: <InboxOutlined sx={{ fontSize: 48, color: '#9CA3AF' }} />,
    title: 'No messages yet',
    description: 'Contact form submissions will show up here.',
    cta: null,
  },
  search: {
    icon: <SearchOffOutlined sx={{ fontSize: 48, color: '#9CA3AF' }} />,
    title: 'No results found',
    description: 'Try adjusting your search or browse all projects.',
    cta: null,
  },
  generic: {
    icon: <InboxOutlined sx={{ fontSize: 48, color: '#9CA3AF' }} />,
    title: 'Nothing here yet',
    description: 'Content will appear here once added.',
    cta: null,
  },
}

interface EmptyStateProps {
  variant?: EmptyVariant
  title?: string
  description?: string
  ctaLabel?: string
  ctaHref?: string
  onCtaClick?: () => void
}

export default function EmptyState({
  variant = 'generic',
  title,
  description,
  ctaLabel,
  ctaHref,
  onCtaClick,
}: EmptyStateProps) {
  const defaults = VARIANTS[variant]

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        py: { xs: 6, md: 10 },
        px: 2,
      }}
    >
      <Box
        sx={{
          width: 80,
          height: 80,
          borderRadius: 0,
          backgroundColor: 'rgba(17,24,39,0.04)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 3,
        }}
      >
        {defaults.icon}
      </Box>

      <Typography
        variant="h6"
        sx={{ color: '#111827', fontWeight: 500, mb: 1 }}
      >
        {title ?? defaults.title}
      </Typography>

      <Typography
        variant="body2"
        sx={{ color: '#6B7280', maxWidth: 320, lineHeight: 1.6, mb: ctaLabel ? 3 : 0 }}
      >
        {description ?? defaults.description}
      </Typography>

      {ctaLabel && ctaHref && (
        <Button component={Link} href={ctaHref} variant="outlined" size="small">
          {ctaLabel}
        </Button>
      )}

      {ctaLabel && onCtaClick && (
        <Button variant="outlined" size="small" onClick={onCtaClick}>
          {ctaLabel}
        </Button>
      )}
    </Box>
  )
}