'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Box, Button, TextField, Typography, Alert, CircularProgress,
  InputAdornment, IconButton,
} from '@mui/material'
import { Visibility, VisibilityOff, AdminPanelSettings } from '@mui/icons-material'
import GlassShell from '@/components/ui/GlassShell'
import { tokens } from '@/styles/tokens'

export default function SetupPage() {
  const router = useRouter()

  const [form, setForm] = useState({
    seed_secret: '',
    username: '',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const validate = (): string | null => {
    if (!form.seed_secret) return 'Seed secret is required.'
    if (form.username.trim().length < 3) return 'Username must be at least 3 characters.'
    if (form.password.length < 8) return 'Password must be at least 8 characters.'
    if (form.password !== form.confirmPassword) return 'Passwords do not match.'
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationError = validate()
    if (validationError) {
      setError(validationError)
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          seed_secret: form.seed_secret,
          username: form.username.trim(),
          password: form.password,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? 'Setup failed. Please try again.')
        return
      }
      setSuccess(true)
      setTimeout(() => router.push('/login'), 2000)
    } catch {
      setError('Network error. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{
      minHeight: '100vh',
      backgroundColor: tokens.background,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: { xs: '16px', md: '32px' },
      backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(17,24,39,0.07) 1px, transparent 0)',
      backgroundSize: '32px 32px',
    }}>
      <Box sx={{ width: '100%', maxWidth: 460 }}>
        <GlassShell>
          {/* Header */}
          <Box sx={{
            padding: '40px 40px 28px',
            borderBottom: '1px solid ' + tokens.border,
            textAlign: 'center',
          }}>
            <Box sx={{
              width: 56, height: 56,
              backgroundColor: tokens.tertiaryDim,
              border: '1px solid rgba(234,88,12,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 20px',
            }}>
              <AdminPanelSettings sx={{ color: tokens.tertiary, fontSize: 26 }} />
            </Box>
            <Typography sx={{ color: tokens.textPrimary, fontSize: '24px', fontWeight: 500, mb: 1.5, letterSpacing: '-0.02em' }}>
              Portfolio Setup
            </Typography>
            <Typography sx={{ color: tokens.textMuted, fontSize: '13px', lineHeight: 1.6 }}>
              One-time admin account creation.
              <br />
              This page disables itself after setup.
            </Typography>
          </Box>

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit} sx={{ padding: '28px 40px 40px' }}>
            {success ? (
              <Alert severity="success" sx={{ mb: 4 }}>
                ✓ Admin account created! Redirecting to login…
              </Alert>
            ) : (
              <>
                {error && (
                  <Alert severity="error" sx={{ mb: 4, fontSize: '13px' }}>
                    {error}
                  </Alert>
                )}

                <TextField
                  fullWidth label="Seed Secret Key" name="seed_secret" type="password"
                  value={form.seed_secret} onChange={handleChange}
                  placeholder="From your .env SEED_SECRET" sx={{ mb: 4 }}
                  helperText="Must match SEED_SECRET in your .env.local"
                />

                <TextField
                  fullWidth label="Admin Username" name="username"
                  value={form.username} onChange={handleChange}
                  placeholder="e.g. faraz" sx={{ mb: 4 }}
                  helperText="Minimum 3 characters"
                />

                <TextField
                  fullWidth label="Password" name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password} onChange={handleChange}
                  sx={{ mb: 4 }} helperText="Minimum 8 characters"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword((s) => !s)} edge="end" size="small" sx={{ color: tokens.textMuted }}>
                          {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <TextField
                  fullWidth label="Confirm Password" name="confirmPassword" type="password"
                  value={form.confirmPassword} onChange={handleChange} sx={{ mb: 6 }}
                />

                <Button
                  type="submit" variant="contained" fullWidth disabled={loading} size="large"
                  sx={{ py: 4, fontSize: '15px' }}
                >
                  {loading ? <CircularProgress size={18} sx={{ color: tokens.textOnDark }} /> : 'Create Admin Account'}
                </Button>
              </>
            )}

            <Typography sx={{ display: 'block', textAlign: 'center', mt: 6, color: tokens.textMuted, fontSize: '13px' }}>
              Already set up?{' '}
              <Box component="a" href="/login" sx={{
                color: tokens.tertiary, fontWeight: 500,
                borderBottom: '1px solid ' + tokens.tertiary,
                '&:hover': { color: tokens.tertiaryDeep, borderBottomColor: tokens.tertiaryDeep },
              }}>
                Go to Login →
              </Box>
            </Typography>
          </Box>
        </GlassShell>
      </Box>
    </Box>
  )
}
