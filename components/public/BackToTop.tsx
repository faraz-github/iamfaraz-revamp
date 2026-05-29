'use client'

import { useState, useEffect } from 'react'
import { Fab, Zoom } from '@mui/material'
import { KeyboardArrowUp } from '@mui/icons-material'
import { tokens } from '@/styles/tokens'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <Zoom in={visible}>
      <Fab
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        size="medium"
        sx={{
          position: 'fixed',
          bottom: { xs: 20, md: 28 },
          right:  { xs: 16, md: 28 },
          zIndex: 1000,
          backgroundColor: tokens.surfaceDark,
          color: tokens.textOnDark,
          boxShadow: 'none',
          borderRadius: 0,
          width: 44, height: 44, minHeight: 44,
          '&:hover': { backgroundColor: '#000', boxShadow: 'none' },
        }}
      >
        <KeyboardArrowUp/>
      </Fab>
    </Zoom>
  )
}
