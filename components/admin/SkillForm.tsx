'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Box, Button, TextField, Typography, Select, MenuItem, FormControl, InputLabel, ToggleButton, ToggleButtonGroup, CircularProgress } from '@mui/material'
import ImageUploadField from './ImageUploadField'
import Toast from '@/components/ui/Toast'
import type { Skill, SkillCategory } from '@/lib/types'

const CATEGORIES: SkillCategory[] = ['Frontend', 'Backend', 'Design', 'Tools', 'Other']

export default function SkillForm({ skill }: { skill?: Skill }) {
  const router = useRouter()
  const isEdit = !!skill
  const [form, setForm] = useState({
    name: skill?.name ?? '',
    category: skill?.category ?? 'Frontend' as SkillCategory,
    icon_type: skill?.icon_type ?? 'emoji' as 'image' | 'emoji',
    icon_url: skill?.icon_url ?? '',
    icon_emoji: skill?.icon_emoji ?? '',
    order: skill?.order ?? 0,
  })
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' })
  const set = (k: string, v: unknown) => setForm((f) => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name) { setToast({ open: true, message: 'Name is required.', severity: 'error' }); return }
    setLoading(true)
    try {
      const url = isEdit ? `/api/skills/${skill!.id}` : '/api/skills'
      const res = await fetch(url, { method: isEdit ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      if (!res.ok) { setToast({ open: true, message: data.error ?? 'Save failed', severity: 'error' }); return }
      setToast({ open: true, message: isEdit ? 'Updated!' : 'Created!', severity: 'success' })
      setTimeout(() => router.push('/dashboard/skills'), 1200)
    } catch { setToast({ open: true, message: 'Network error.', severity: 'error' }) }
    finally { setLoading(false) }
  }

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2.5, mb: 3 }}>
        <TextField fullWidth label="Skill Name *" value={form.name} onChange={(e) => set('name', e.target.value)} />
        <FormControl fullWidth>
          <InputLabel>Category</InputLabel>
          <Select value={form.category} label="Category" onChange={(e) => set('category', e.target.value)}>
            {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </Select>
        </FormControl>
        <TextField fullWidth label="Display Order" type="number" value={form.order} onChange={(e) => set('order', Number(e.target.value))} />
      </Box>

      <Typography sx={{ color: '#4B5563', fontSize: '13px', fontWeight: 500, mb: 1.5 }}>Icon Type</Typography>
      <ToggleButtonGroup value={form.icon_type} exclusive onChange={(_, v) => v && set('icon_type', v)} sx={{ mb: 2.5 }}>
        <ToggleButton value="emoji" sx={{ color: '#4B5563', '&.Mui-selected': { color: '#EA580C', backgroundColor: 'rgba(234,88,12,0.10)' } }}>Emoji</ToggleButton>
        <ToggleButton value="image" sx={{ color: '#4B5563', '&.Mui-selected': { color: '#EA580C', backgroundColor: 'rgba(234,88,12,0.10)' } }}>Image Upload</ToggleButton>
      </ToggleButtonGroup>

      {form.icon_type === 'emoji' ? (
        <TextField fullWidth label="Emoji" value={form.icon_emoji} onChange={(e) => set('icon_emoji', e.target.value)} placeholder="e.g. ⚛️" sx={{ mb: 3, maxWidth: 200 }} helperText="Paste or type an emoji" />
      ) : (
        <Box sx={{ mb: 3 }}>
          <ImageUploadField label="Icon Image" bucket="skill-icons" value={form.icon_url || undefined}
            onChange={(url) => set('icon_url', url)} onRemove={() => set('icon_url', '')} />
        </Box>
      )}

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
        <Button variant="outlined" onClick={() => router.push('/dashboard/skills')} disabled={loading}>Cancel</Button>
        <Button type="submit" variant="contained" disabled={loading}>
          {loading ? <CircularProgress size={18} sx={{ color: 'white' }} /> : isEdit ? 'Save Changes' : 'Create'}
        </Button>
      </Box>
      <Toast open={toast.open} message={toast.message} severity={toast.severity} onClose={() => setToast((t) => ({ ...t, open: false }))} />
    </Box>
  )
}
