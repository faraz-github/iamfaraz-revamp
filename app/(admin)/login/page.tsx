'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  Box, Button, TextField, Typography, Alert, CircularProgress,
  InputAdornment, IconButton,
} from '@mui/material'
import { Visibility, VisibilityOff, Lock } from '@mui/icons-material'
import GlassShell from '@/components/ui/GlassShell'
import { tokens } from '@/styles/tokens'

// Inner component: uses useSearchParams(), so it must live inside a
// <Suspense> boundary (Next.js requirement for client-side search params).
function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get('from') ?? '/dashboard'

  const [form, setForm] = useState({ username: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.username || !form.password) {
      setError('Please enter your username and password.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? 'Login failed. Please try again.')
        return
      }
      router.push(redirectTo)
      router.refresh()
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
      <Box sx={{ width: '100%', maxWidth: 420 }}>
        <GlassShell>
          {/* Header */}
          <Box sx={{
            padding: '40px 40px 28px',
            textAlign: 'center',
            borderBottom: '1px solid ' + tokens.border,
          }}>
            <Box sx={{
              width: 52, height: 52,
              background: 'linear-gradient(135deg, ' + tokens.tertiary + ', ' + tokens.tertiaryDeep + ')',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 20px',
            }}>
              <Lock sx={{ color: tokens.textOnDark, fontSize: 22 }} />
            </Box>
            <Typography sx={{ color: tokens.textPrimary, fontSize: '24px', fontWeight: 500, mb: 1, letterSpacing: '-0.02em' }}>
              Admin Login
            </Typography>
            <Typography sx={{ color: tokens.textMuted, fontSize: '13px' }}>
              iamfaraz.dev dashboard
            </Typography>
          </Box>

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit} sx={{ padding: '32px 40px 40px' }}>
            {error && (
              <Alert severity="error" sx={{ mb: 6, fontSize: '13px' }}>
                {error}
              </Alert>
            )}

            <TextField
              fullWidth label="Username" name="username"
              value={form.username} onChange={handleChange}
              autoComplete="username" autoFocus sx={{ mb: 4 }}
            />

            <TextField
              fullWidth label="Password" name="password"
              type={showPassword ? 'text' : 'password'}
              value={form.password} onChange={handleChange}
              autoComplete="current-password" sx={{ mb: 6 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword((s) => !s)}
                      edge="end" size="small"
                      sx={{ color: tokens.textMuted }}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit" variant="contained" fullWidth disabled={loading} size="large"
              sx={{ py: 4, fontSize: '15px' }}
            >
              {loading ? <CircularProgress size={18} sx={{ color: tokens.textOnDark }} /> : 'Sign In'}
            </Button>

            <Box sx={{ mt: 7, pt: 6, borderTop: '1px solid ' + tokens.border, textAlign: 'center' }}>
              <Typography sx={{ color: tokens.textMuted, fontSize: '13px' }}>
                First time?{' '}
                <Box component="a" href="/setup" sx={{
                  color: tokens.tertiary, fontWeight: 500,
                  borderBottom: '1px solid ' + tokens.tertiary,
                  '&:hover': { color: tokens.tertiaryDeep, borderBottomColor: tokens.tertiaryDeep },
                }}>
                  Run setup
                </Box>
              </Typography>
            </Box>
          </Box>
        </GlassShell>
      </Box>
    </Box>
  )
}

// Page export wraps the form in <Suspense> so useSearchParams() is allowed
// during prerender (Next.js missing-suspense-with-csr-bailout requirement).
export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  )
}
