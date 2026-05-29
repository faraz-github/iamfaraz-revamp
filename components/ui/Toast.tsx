'use client'

import { Snackbar, Alert, AlertColor } from '@mui/material'

interface ToastProps {
  open: boolean
  message: string
  severity?: AlertColor
  onClose: () => void
  duration?: number
}

export default function Toast({
  open,
  message,
  severity = 'success',
  onClose,
  duration = 4000,
}: ToastProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={duration}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
      <Alert
        onClose={onClose}
        severity={severity}
        variant="filled"
        sx={{ minWidth: 280, fontSize: '14px' }}
      >
        {message}
      </Alert>
    </Snackbar>
  )
}
