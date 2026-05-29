'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Box, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from '@mui/material'
import Link from 'next/link'
import { Add } from '@mui/icons-material'
import DashboardStatsGrid from '@/components/admin/DashboardStats'
import GlassShell from '@/components/ui/GlassShell'
import { formatRelativeDate } from '@/lib/utils'
import { tokens } from '@/styles/tokens'
import type { DashboardStats, Contact } from '@/lib/types'

const STATUS_COLORS: Record<string, string> = {
  new: tokens.tertiary, responded: tokens.success, archived: tokens.textMuted,
}

export default function DashboardPage() {
  const router = useRouter()
  const [stats, setStats]     = useState<DashboardStats | null>(null)
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/dashboard-stats').then(r => r.ok ? r.json() : null),
      fetch('/api/contacts-list').then(r => r.ok ? r.json() : null),
    ]).then(([statsData, contactsData]) => {
      if (statsData?.data) setStats(statsData.data)
      if (contactsData?.data) setContacts(contactsData.data.slice(0, 6))
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (!loading) return
    fetch('/api/contacts/list').then(async r => {
      if (r.ok) {
        const d = await r.json()
        if (d.data) setContacts(d.data.slice(0, 6))
      }
    }).catch(() => {})
  }, [loading])

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', mb: 12, flexWrap: 'wrap', gap: 4 }}>
        <Box>
          <Typography component="h1" sx={{ fontWeight: 300, fontSize: '40px', color: tokens.textPrimary, letterSpacing: '-0.04em', lineHeight: 1 }}>
            Dashboard
          </Typography>
          <Typography sx={{ color: tokens.textMuted, fontSize: '15px', mt: 3 }}>
            Welcome back. Here&apos;s what&apos;s happening.
          </Typography>
        </Box>
        <Button component={Link} href="/dashboard/projects/new" variant="contained" startIcon={<Add sx={{ fontSize: '18px !important' }}/>} size="small">
          New Project
        </Button>
      </Box>

      {stats && <DashboardStatsGrid stats={stats}/>}

      {/* Quick actions */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2,1fr)', md: 'repeat(4,1fr)' }, gap: 4, mb: 12 }}>
        {[
          { label: 'Add Project', href: '/dashboard/projects/new' },
          { label: 'Add Testimonial', href: '/dashboard/testimonials/new' },
          { label: 'Add Skill', href: '/dashboard/skills/new' },
          { label: 'Edit Personal Info', href: '/dashboard/personal' },
        ].map((a) => (
          <Button key={a.href} component={Link} href={a.href} variant="outlined" size="small" fullWidth
            sx={{ py: 3.5, fontSize: '13px' }}>
            {a.label}
          </Button>
        ))}
      </Box>

      {/* Recent contacts */}
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 6 }}>
          <Typography sx={{ color: tokens.textPrimary, fontWeight: 500, fontSize: '18px', letterSpacing: '-0.01em' }}>
            Recent Messages
          </Typography>
          <Button component={Link} href="/dashboard/contacts" variant="text" size="small"
            sx={{ color: tokens.tertiary, fontSize: '13px', '&:hover': { color: tokens.tertiaryDeep, backgroundColor: 'transparent' } }}>
            View All →
          </Button>
        </Box>

        {contacts.length === 0 ? (
          <GlassShell light>
            <Box sx={{ p: 10, textAlign: 'center' }}>
              <Typography sx={{ color: tokens.textMuted, fontSize: '14px' }}>
                No messages yet.
              </Typography>
            </Box>
          </GlassShell>
        ) : (
          <GlassShell light>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Subject</TableCell>
                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Time</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {contacts.map((c) => (
                    <TableRow
                      key={c.id}
                      onClick={() => router.push('/dashboard/contacts')}
                      sx={{ cursor: 'pointer' }}
                    >
                      <TableCell>
                        <Typography sx={{ color: c.is_read ? tokens.textSecondary : tokens.textPrimary, fontSize: '13px', fontWeight: c.is_read ? 400 : 500 }}>
                          {c.name}
                        </Typography>
                        <Typography sx={{ color: tokens.textMuted, fontSize: '11px', mt: 0.25 }}>{c.email}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ color: tokens.textSecondary, fontSize: '13px', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {c.subject}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                        <Typography sx={{ color: tokens.textMuted, fontSize: '12px' }}>
                          {formatRelativeDate(c.created_at)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip label={c.status} size="small" sx={{
                          backgroundColor: (STATUS_COLORS[c.status] ?? tokens.textMuted) + '15',
                          color: STATUS_COLORS[c.status] ?? tokens.textMuted,
                          fontSize: '11px', height: 22, borderRadius: 0,
                          border: 'none',
                        }}/>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </GlassShell>
        )}
      </Box>
    </Box>
  )
}
