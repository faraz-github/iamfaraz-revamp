'use client'

import { useState } from 'react'
import {
  Box, Button, TextField, Typography, Alert, CircularProgress, Grid,
} from '@mui/material'
import { Send, CheckCircle } from '@mui/icons-material'
import { tokens } from '@/styles/tokens'
import { isValidEmail } from '@/lib/utils'

interface FormState {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

const INITIAL: FormState = { name: '', email: '', phone: '', subject: '', message: '' }

export default function ContactForm() {
  const [form, setForm]         = useState<FormState>(INITIAL)
  const [errors, setErrors]     = useState<Partial<FormState>>({})
  const [loading, setLoading]   = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [apiError, setApiError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    setApiError('')
  }

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {}
    if (!form.name.trim()) newErrors.name = 'Name is required.'
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!isValidEmail(form.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }
    if (!form.subject.trim()) newErrors.subject = 'Subject is required.'
    if (!form.message.trim()) {
      newErrors.message = 'Message is required.'
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.'
    } else if (form.message.trim().length > 5000) {
      newErrors.message = 'Message cannot exceed 5000 characters.'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    setApiError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) {
        setApiError(data.error ?? 'Something went wrong. Please try again.')
        return
      }
      setSubmitted(true)
      setForm(INITIAL)
    } catch {
      setApiError('Network error. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <Box sx={{ textAlign: 'center', py: 14, px: 4 }}>
        <Box sx={{
          width: 64, height: 64,
          backgroundColor: 'rgba(22,163,74,0.08)',
          border: '1px solid rgba(22,163,74,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          mx: 'auto', mb: 6,
        }}>
          <CheckCircle sx={{ color: tokens.success, fontSize: 32 }}/>
        </Box>
        <Typography sx={{ fontSize: '24px', fontWeight: 500, color: tokens.textPrimary, mb: 3, letterSpacing: '-0.02em' }}>
          Message Sent
        </Typography>
        <Typography sx={{ color: tokens.textSecondary, fontSize: '15px', maxWidth: 380, mx: 'auto', mb: 6, lineHeight: 1.65 }}>
          Thank you for reaching out. I&apos;ll get back to you within 24 hours. Check your inbox for a confirmation email.
        </Typography>
        <Button variant="outlined" onClick={() => setSubmitted(false)}>
          Send Another Message
        </Button>
      </Box>
    )
  }

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      {apiError && (
        <Alert severity="error" sx={{ mb: 6, fontSize: '13px' }}>
          {apiError}
        </Alert>
      )}

      <Grid container spacing={2.5}>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Full Name *" name="name" value={form.name}
            onChange={handleChange} error={!!errors.name} helperText={errors.name}
            autoComplete="name" inputProps={{ 'aria-label': 'Full name' }}/>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Email Address *" name="email" type="email" value={form.email}
            onChange={handleChange} error={!!errors.email} helperText={errors.email}
            autoComplete="email" inputProps={{ 'aria-label': 'Email address' }}/>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Phone (Optional)" name="phone" type="tel" value={form.phone}
            onChange={handleChange} autoComplete="tel" inputProps={{ 'aria-label': 'Phone number' }}/>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Subject *" name="subject" value={form.subject}
            onChange={handleChange} error={!!errors.subject} helperText={errors.subject}
            inputProps={{ 'aria-label': 'Subject' }}/>
        </Grid>
        <Grid item xs={12}>
          <TextField fullWidth label="Message *" name="message" multiline rows={6} value={form.message}
            onChange={handleChange} error={!!errors.message}
            helperText={errors.message ?? `${form.message.length}/5000 characters`}
            inputProps={{ 'aria-label': 'Message', maxLength: 5000 }}/>
        </Grid>
        <Grid item xs={12}>
          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={loading}
            endIcon={loading
              ? <CircularProgress size={16} sx={{ color: tokens.textOnDark }}/>
              : <Send sx={{ fontSize: '16px !important' }}/>}
            sx={{ py: 4, fontSize: '15px' }}
          >
            {loading ? 'Sending…' : 'Send Message'}
          </Button>
        </Grid>
      </Grid>

      <Typography sx={{
        color: tokens.textMuted, display: 'block', mt: 5, textAlign: 'center', fontSize: '12px',
      }}>
        I typically respond within 24 hours. Your information is never shared with third parties.
      </Typography>
    </Box>
  )
}
