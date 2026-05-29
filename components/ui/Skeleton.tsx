import { Box, Skeleton as MuiSkeleton } from '@mui/material'

// ── Project card skeleton ─────────────────────
export function ProjectCardSkeleton() {
  return (
    <Box
      sx={{
        backgroundColor: '#FFFFFF',
        border: '1px solid rgba(17,24,39,0.08)',
        borderRadius: 0,
        overflow: 'hidden',
      }}
    >
      <MuiSkeleton variant="rectangular" height={220} sx={{ backgroundColor: 'rgba(17,24,39,0.06)' }} />
      <Box sx={{ p: 2.5 }}>
        <MuiSkeleton height={24} width="70%" sx={{ mb: 1, backgroundColor: 'rgba(17,24,39,0.06)' }} />
        <MuiSkeleton height={16} sx={{ mb: 0.5, backgroundColor: 'rgba(17,24,39,0.06)' }} />
        <MuiSkeleton height={16} width="85%" sx={{ mb: 0.5, backgroundColor: 'rgba(17,24,39,0.06)' }} />
        <MuiSkeleton height={16} width="60%" sx={{ mb: 2, backgroundColor: 'rgba(17,24,39,0.06)' }} />
        <Box sx={{ display: 'flex', gap: 1, mb: 2.5 }}>
          {[50, 70, 60].map((w, i) => (
            <MuiSkeleton key={i} height={22} width={w} sx={{ borderRadius: 0, backgroundColor: 'rgba(17,24,39,0.06)' }} />
          ))}
        </Box>
        <MuiSkeleton variant="rectangular" height={36} sx={{ borderRadius: 0, backgroundColor: 'rgba(17,24,39,0.06)' }} />
      </Box>
    </Box>
  )
}

// ── Project grid skeleton ─────────────────────
export function ProjectGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
        gap: { xs: 2.5, md: 3 },
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <ProjectCardSkeleton key={i} />
      ))}
    </Box>
  )
}

// ── Testimonial card skeleton ─────────────────
export function TestimonialCardSkeleton() {
  return (
    <Box
      sx={{
        backgroundColor: '#FFFFFF',
        border: '1px solid rgba(17,24,39,0.08)',
        borderRadius: 0,
        p: 3,
      }}
    >
      <MuiSkeleton height={16} sx={{ mb: 0.5, backgroundColor: 'rgba(17,24,39,0.06)' }} />
      <MuiSkeleton height={16} sx={{ mb: 0.5, backgroundColor: 'rgba(17,24,39,0.06)' }} />
      <MuiSkeleton height={16} width="75%" sx={{ mb: 0.5, backgroundColor: 'rgba(17,24,39,0.06)' }} />
      <MuiSkeleton height={16} sx={{ mb: 0.5, backgroundColor: 'rgba(17,24,39,0.06)' }} />
      <MuiSkeleton height={16} width="60%" sx={{ mb: 3, backgroundColor: 'rgba(17,24,39,0.06)' }} />
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <MuiSkeleton variant="circular" width={42} height={42} sx={{ backgroundColor: 'rgba(17,24,39,0.06)', flexShrink: 0 }} />
        <Box sx={{ flex: 1 }}>
          <MuiSkeleton height={16} width="50%" sx={{ mb: 0.5, backgroundColor: 'rgba(17,24,39,0.06)' }} />
          <MuiSkeleton height={14} width="70%" sx={{ backgroundColor: 'rgba(17,24,39,0.06)' }} />
        </Box>
      </Box>
    </Box>
  )
}

// ── Text lines skeleton ───────────────────────
export function TextSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <Box>
      {Array.from({ length: lines }).map((_, i) => (
        <MuiSkeleton
          key={i}
          height={16}
          width={i === lines - 1 ? '65%' : '100%'}
          sx={{ mb: 1, backgroundColor: 'rgba(17,24,39,0.06)' }}
        />
      ))}
    </Box>
  )
}

// ── Page hero skeleton ────────────────────────
export function HeroSkeleton() {
  return (
    <Box sx={{ textAlign: 'center', py: 10, px: 2 }}>
      <MuiSkeleton height={24} width={120} sx={{ mx: 'auto', mb: 3, borderRadius: 0, backgroundColor: 'rgba(17,24,39,0.06)' }} />
      <MuiSkeleton height={72} width="70%" sx={{ mx: 'auto', mb: 2, backgroundColor: 'rgba(17,24,39,0.06)' }} />
      <MuiSkeleton height={28} width="45%" sx={{ mx: 'auto', mb: 5, backgroundColor: 'rgba(17,24,39,0.06)' }} />
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
        <MuiSkeleton height={48} width={160} sx={{ borderRadius: 0, backgroundColor: 'rgba(17,24,39,0.06)' }} />
        <MuiSkeleton height={48} width={140} sx={{ borderRadius: 0, backgroundColor: 'rgba(17,24,39,0.06)' }} />
      </Box>
    </Box>
  )
}

// ── Admin table row skeleton ──────────────────
export function TableRowSkeleton({ cols = 4 }: { cols?: number }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.5, px: 2 }}>
      {Array.from({ length: cols }).map((_, i) => (
        <MuiSkeleton
          key={i}
          height={16}
          sx={{ flex: i === 0 ? 2 : 1, backgroundColor: 'rgba(17,24,39,0.06)' }}
        />
      ))}
    </Box>
  )
}
