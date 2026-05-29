'use client'

import { useState } from 'react'
import { Box, Button, TextField, Typography, Tabs, Tab, CircularProgress } from '@mui/material'
import Toast from '@/components/ui/Toast'
import type { AboutContent } from '@/lib/types'

const SECTIONS = [
  { key: 'main', label: 'Main Bio', hint: 'Your primary bio shown on the homepage About section.' },
  { key: 'highlights', label: 'Highlights', hint: 'Key achievements or bullet points (one per line).' },
]

export default function AboutForm({ content }: { content: AboutContent[] }) {
  const findContent = (section: string) => content.find((c) => c.section === section)?.content ?? ''

  const [tab, setTab] = useState(0)
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(SECTIONS.map((s) => [s.key, findContent(s.key)]))
  )
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' })

  const current = SECTIONS[tab]

  const handleSave = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/about', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ section: current.key, content: values[current.key] }),
      })
      const data = await res.json()
      if (!res.ok) { setToast({ open: true, message: data.error ?? 'Save failed', severity: 'error' }); return }
      setToast({ open: true, message: 'Saved!', severity: 'success' })
    } catch { setToast({ open: true, message: 'Network error.', severity: 'error' }) }
    finally { setLoading(false) }
  }

  return (
    <Box>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3, borderBottom: '1px solid rgba(17,24,39,0.08)' }}>
        {SECTIONS.map((s) => <Tab key={s.key} label={s.label} />)}
      </Tabs>

      <Typography variant="caption" sx={{ color: '#6B7280', display: 'block', mb: 2 }}>{current.hint}</Typography>

      <TextField
        fullWidth
        multiline
        minRows={8}
        value={values[current.key]}
        onChange={(e) => setValues((v) => ({ ...v, [current.key]: e.target.value }))}
        placeholder={`Write your ${current.label.toLowerCase()} here...`}
        sx={{ mb: 3 }}
      />

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
          {values[current.key].length} characters
        </Typography>
        <Button variant="contained" onClick={handleSave} disabled={loading} sx={{ minWidth: 120 }}>
          {loading ? <CircularProgress size={18} sx={{ color: 'white' }} /> : 'Save Section'}
        </Button>
      </Box>

      <Toast open={toast.open} message={toast.message} severity={toast.severity} onClose={() => setToast((t) => ({ ...t, open: false }))} />
    </Box>
  )
}
