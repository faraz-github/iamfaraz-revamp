'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Box, Button, TextField, Typography, Switch, FormControlLabel, Avatar, CircularProgress } from '@mui/material'
import ImageUploadField from '@/components/admin/ImageUploadField'
import Toast from '@/components/ui/Toast'
import { getInitials } from '@/lib/utils'
import type { Testimonial } from '@/lib/types'

interface Props { testimonial?: Testimonial }

export default function TestimonialForm({ testimonial }: Props) {
  const router = useRouter()
  const isEdit = !!testimonial
  const [form, setForm] = useState({
    client_name: testimonial?.client_name ?? '',
    client_title: testimonial?.client_title ?? '',
    testimonial_text: testimonial?.testimonial_text ?? '',
    avatar_url: testimonial?.avatar_url ?? '',
    featured: testimonial?.featured ?? false,
    order: testimonial?.order ?? 0,
  })
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' })
  const set = (k: string, v: unknown) => setForm((f) => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.client_name || !form.client_title || !form.testimonial_text) {
      setToast({ open: true, message: 'Name, title, and testimonial text are required.', severity: 'error' }); return
    }
    setLoading(true)
    try {
      const url = isEdit ? `/api/testimonials/${testimonial!.id}` : '/api/testimonials'
      const res = await fetch(url, { method: isEdit ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      if (!res.ok) { setToast({ open: true, message: data.error ?? 'Save failed', severity: 'error' }); return }
      setToast({ open: true, message: isEdit ? 'Updated!' : 'Created!', severity: 'success' })
      setTimeout(() => router.push('/dashboard/testimonials'), 1200)
    } catch { setToast({ open: true, message: 'Network error.', severity: 'error' }) }
    finally { setLoading(false) }
  }

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2.5, mb: 3 }}>
        <TextField fullWidth label="Client Name *" value={form.client_name} onChange={(e) => set('client_name', e.target.value)} />
        <TextField fullWidth label="Job Title *" value={form.client_title} onChange={(e) => set('client_title', e.target.value)} />
        <TextField fullWidth label="Testimonial *" value={form.testimonial_text} onChange={(e) => set('testimonial_text', e.target.value)} multiline rows={4} sx={{ gridColumn: '1 / -1' }} />
        <TextField fullWidth label="Display Order" type="number" value={form.order} onChange={(e) => set('order', Number(e.target.value))} />
        <FormControlLabel control={<Switch checked={form.featured} onChange={(e) => set('featured', e.target.checked)} color="primary" />} label={<Typography sx={{ color: '#111827', fontSize: '14px' }}>Featured</Typography>} sx={{ alignSelf: 'center' }} />
      </Box>

      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Avatar src={form.avatar_url} sx={{ width: 52, height: 52, backgroundColor: '#EA580C' }}>
            {!form.avatar_url && form.client_name ? getInitials(form.client_name) : null}
          </Avatar>
          <Typography sx={{ color: '#6B7280', fontSize: '13px' }}>
            {form.avatar_url ? 'Avatar uploaded' : 'Using initials fallback'}
          </Typography>
        </Box>
        <ImageUploadField label="Avatar (optional)" bucket="testimonial-avatars" value={form.avatar_url || undefined}
          onChange={(url) => set('avatar_url', url)} onRemove={() => set('avatar_url', '')} />
      </Box>

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
        <Button variant="outlined" onClick={() => router.push('/dashboard/testimonials')} disabled={loading}>Cancel</Button>
        <Button type="submit" variant="contained" disabled={loading}>
          {loading ? <CircularProgress size={18} sx={{ color: 'white' }} /> : isEdit ? 'Save Changes' : 'Create'}
        </Button>
      </Box>
      <Toast open={toast.open} message={toast.message} severity={toast.severity} onClose={() => setToast((t) => ({ ...t, open: false }))} />
    </Box>
  )
}
