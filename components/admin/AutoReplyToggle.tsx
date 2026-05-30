'use client'

import { useState } from 'react'
import { Box, Typography, Switch, Alert } from '@mui/material'

interface Props {
  initialEnabled: boolean
}

export default function AutoReplyToggle({ initialEnabled }: Props) {
  const [enabled, setEnabled] = useState(initialEnabled)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleToggle = async () => {
    const next = !enabled
    setEnabled(next)
    setSaving(true)
    setError(null)
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'user_auto_reply_enabled', value: next ? 'true' : 'false' }),
      })
      if (!res.ok) throw new Error('Failed to save')
    } catch {
      setEnabled(!next) // roll back optimistic update
      setError('Failed to save. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Box sx={{
      border: '1px solid #E5E7EB', borderRadius: 2, p: 3, mb: 4, bgcolor: '#FAFAFA',
      display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 3,
    }}>
      <Box sx={{ flex: 1 }}>
        <Typography sx={{ fontWeight: 600, color: '#111827', mb: 0.5 }}>
          Send auto-reply to form submitters
        </Typography>
        <Typography variant="body2" sx={{ color: '#6B7280' }}>
          When on, the person who fills out the contact form receives a confirmation email.
          Keep this off until <code>GMAIL_USER</code> and <code>GMAIL_APP_PASSWORD</code> point
          to the account you want replies to come from.
        </Typography>
        {error && <Alert severity="error" sx={{ mt: 1.5 }}>{error}</Alert>}
      </Box>
      <Switch checked={enabled} onChange={handleToggle} disabled={saving} />
    </Box>
  )
}
