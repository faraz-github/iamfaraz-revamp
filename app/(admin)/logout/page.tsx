'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Box, CircularProgress, Typography } from '@mui/material'
import { tokens } from '@/styles/tokens'
export default function LogoutPage() {
  const router = useRouter()
  useEffect(() => {
    fetch('/api/auth/logout', { method: 'POST' }).finally(() => { router.push('/login'); router.refresh() })
  }, [router])
  return (
    <Box sx={{ minHeight:'100vh',backgroundColor:tokens.background,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:4 }}>
      <CircularProgress sx={{ color: tokens.primary }} />
      <Typography sx={{ color: tokens.textMuted, fontSize:'14px' }}>Signing out…</Typography>
    </Box>
  )
}
