import { Box, Typography } from '@mui/material'
import { Folder, FormatQuote, Code, Mail, MarkEmailUnread } from '@mui/icons-material'
import GlassShell from '@/components/ui/GlassShell'
import { tokens } from '@/styles/tokens'
import type { DashboardStats } from '@/lib/types'

interface StatCardProps {
  label: string
  value: number
  icon: React.ReactNode
  highlight?: boolean
  sub?: string
}

function StatCard({ label, value, icon, highlight, sub }: StatCardProps) {
  return (
    <GlassShell light style={{ height: '100%' }}>
      <Box sx={{
        p: { xs: 5, md: 6 },
        display: 'flex', alignItems: 'center', gap: 5, height: '100%',
      }}>
        <Box sx={{
          width: 48, height: 48,
          backgroundColor: highlight ? tokens.tertiaryDim : 'rgba(17,24,39,0.04)',
          border: '1px solid ' + (highlight ? 'rgba(234,88,12,0.2)' : tokens.border),
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: highlight ? tokens.tertiary : tokens.textMuted,
          flexShrink: 0,
          '& .MuiSvgIcon-root': { fontSize: 20 },
        }}>
          {icon}
        </Box>
        <Box>
          <Typography sx={{ color: tokens.textPrimary, fontSize: '32px', fontWeight: 300, lineHeight: 1, letterSpacing: '-0.04em' }}>
            {value}
          </Typography>
          <Typography sx={{ color: tokens.textMuted, fontSize: '13px', mt: 1.5 }}>{label}</Typography>
          {sub && <Typography sx={{ color: tokens.tertiary, fontSize: '11px', mt: 0.5 }}>{sub}</Typography>}
        </Box>
      </Box>
    </GlassShell>
  )
}

export default function DashboardStatsGrid({ stats }: { stats: DashboardStats }) {
  return (
    <Box sx={{
      display: 'grid',
      gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(5, 1fr)' },
      gap: 4,
      mb: 10,
    }}>
      <StatCard label="Projects" value={stats.totalProjects} icon={<Folder />} />
      <StatCard label="Testimonials" value={stats.totalTestimonials} icon={<FormatQuote />} />
      <StatCard label="Skills" value={stats.totalSkills} icon={<Code />} />
      <StatCard label="Total Messages" value={stats.totalContacts} icon={<Mail />} />
      <StatCard
        label="Unread"
        value={stats.unreadContacts}
        icon={<MarkEmailUnread />}
        highlight={stats.unreadContacts > 0}
        sub={stats.unreadContacts > 0 ? 'Need attention' : undefined}
      />
    </Box>
  )
}
