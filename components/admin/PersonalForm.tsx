'use client'

import { useState } from 'react'
import { Box, Button, TextField, Typography, Switch, FormControlLabel, Select, MenuItem, FormControl, InputLabel, CircularProgress, Divider } from '@mui/material'
import Toast from '@/components/ui/Toast'
import type { PersonalContent, AvailabilityStatus } from '@/lib/types'

const STATUSES: AvailabilityStatus[] = ['Available', 'Busy, But Open', 'Not Available']

export default function PersonalForm({ personal }: { personal?: PersonalContent | null }) {
  const [form, setForm] = useState({
    name: personal?.name ?? '',
    title: personal?.title ?? '',
    email: personal?.email ?? '',
    phone: personal?.phone ?? '',
    location: personal?.location ?? '',
    availability: personal?.availability ?? true,
    availability_status: personal?.availability_status ?? 'Available' as AvailabilityStatus,
    social_links: {
      linkedin: personal?.social_links?.linkedin ?? '',
      github: personal?.social_links?.github ?? '',
      twitter: personal?.social_links?.twitter ?? '',
    },
  })
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' })

  const set = (k: string, v: unknown) => setForm((f) => ({ ...f, [k]: v }))
  const setSocial = (k: string, v: string) => setForm((f) => ({ ...f, social_links: { ...f.social_links, [k]: v } }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.title || !form.email) {
      setToast({ open: true, message: 'Name, title, and email are required.', severity: 'error' }); return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/personal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) { setToast({ open: true, message: data.error ?? 'Save failed', severity: 'error' }); return }
      setToast({ open: true, message: 'Personal info saved!', severity: 'success' })
    } catch { setToast({ open: true, message: 'Network error.', severity: 'error' }) }
    finally { setLoading(false) }
  }

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Typography sx={{ color: '#EA580C', fontSize: '12px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px', mb: 2 }}>Basic Info</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2.5, mb: 4 }}>
        <TextField fullWidth label="Full Name *" value={form.name} onChange={(e) => set('name', e.target.value)} />
        <TextField fullWidth label="Job Title *" value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="Full-Stack Developer & Designer" />
        <TextField fullWidth label="Email *" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} />
        <TextField fullWidth label="Phone (optional)" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
        <TextField fullWidth label="Location (optional)" value={form.location} onChange={(e) => set('location', e.target.value)} placeholder="e.g. India · Remote-friendly" sx={{ gridColumn: { md: '1 / -1' } }} />
      </Box>

      <Divider sx={{ borderColor: 'rgba(17,24,39,0.08)', mb: 3 }} />

      <Typography sx={{ color: '#EA580C', fontSize: '12px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px', mb: 2 }}>Availability</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 2.5, flexWrap: 'wrap' }}>
        <FormControlLabel
          control={<Switch checked={form.availability} onChange={(e) => set('availability', e.target.checked)} color="primary" />}
          label={<Typography sx={{ color: '#111827', fontSize: '14px' }}>Available for work</Typography>}
        />
        <FormControl sx={{ minWidth: 220 }}>
          <InputLabel>Status</InputLabel>
          <Select value={form.availability_status} label="Status" onChange={(e) => set('availability_status', e.target.value)}>
            {STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </Select>
        </FormControl>
      </Box>

      <Divider sx={{ borderColor: 'rgba(17,24,39,0.08)', mb: 3 }} />

      <Typography sx={{ color: '#EA580C', fontSize: '12px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px', mb: 2 }}>Social Links</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2.5, mb: 4 }}>
        <TextField fullWidth label="LinkedIn URL" value={form.social_links.linkedin} onChange={(e) => setSocial('linkedin', e.target.value)} placeholder="https://linkedin.com/in/..." />
        <TextField fullWidth label="GitHub URL" value={form.social_links.github} onChange={(e) => setSocial('github', e.target.value)} placeholder="https://github.com/..." />
        <TextField fullWidth label="Twitter / X URL" value={form.social_links.twitter} onChange={(e) => setSocial('twitter', e.target.value)} placeholder="https://twitter.com/..." />
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button type="submit" variant="contained" disabled={loading} sx={{ minWidth: 140 }}>
          {loading ? <CircularProgress size={18} sx={{ color: 'white' }} /> : 'Save Changes'}
        </Button>
      </Box>

      <Toast open={toast.open} message={toast.message} severity={toast.severity} onClose={() => setToast((t) => ({ ...t, open: false }))} />
    </Box>
  )
}
