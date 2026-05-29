'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material'
import { Delete } from '@mui/icons-material'

interface AdminDeleteButtonProps {
  id: string
  type: 'projects' | 'testimonials' | 'skills'
  label?: string
}

export default function AdminDeleteButton({ id, type, label }: AdminDeleteButtonProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleDelete = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/${type}/${id}`, { method: 'DELETE' })
      if (res.ok) { router.refresh(); setOpen(false) }
    } finally { setLoading(false) }
  }

  return (
    <>
      <IconButton size="small" onClick={() => setOpen(true)} sx={{ color: '#6B7280', '&:hover': { color: '#DC2626' } }}>
        <Delete fontSize="small" />
      </IconButton>
      <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { backgroundColor: '#FFFFFF', border: '1px solid rgba(17,24,39,0.08)', borderRadius: 0 } }}>
        <DialogTitle sx={{ color: '#111827', fontSize: '16px' }}>Confirm Delete</DialogTitle>
        <DialogContent><Typography sx={{ color: '#4B5563', fontSize: '14px' }}>Are you sure you want to delete {label ?? 'this item'}? This cannot be undone.</Typography></DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setOpen(false)} sx={{ color: '#6B7280' }}>Cancel</Button>
          <Button onClick={handleDelete} variant="contained" disabled={loading} sx={{ backgroundColor: '#DC2626', '&:hover': { backgroundColor: '#dc2626' } }}>Delete</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
