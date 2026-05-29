'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { Box, Button, Typography, CircularProgress, IconButton } from '@mui/material'
import { CloudUpload, Delete, Image as ImageIcon } from '@mui/icons-material'

interface ImageUploadFieldProps {
  label?: string
  bucket: 'project-images' | 'testimonial-avatars' | 'skill-icons'
  value?: string        // current URL
  onChange: (url: string) => void
  onRemove?: () => void
  accept?: string
  helperText?: string
}

export default function ImageUploadField({
  label = 'Upload Image',
  bucket,
  value,
  onChange,
  onRemove,
  accept = 'image/jpeg,image/png,image/webp,image/gif',
  helperText,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [dragOver, setDragOver] = useState(false)

  const upload = async (file: File) => {
    setUploading(true)
    setError('')
    try {
      const form = new FormData()
      form.append('file', file)
      form.append('bucket', bucket)

      const res = await fetch('/api/upload', { method: 'POST', body: form })
      const data = await res.json()

      if (!res.ok) { setError(data.error ?? 'Upload failed'); return }
      onChange(data.url)
    } catch {
      setError('Upload failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) upload(file)
    e.target.value = ''
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files?.[0]
    if (file) upload(file)
  }

  return (
    <Box>
      {label && (
        <Typography sx={{ color: '#4B5563', fontSize: '13px', mb: 1, fontWeight: 500 }}>
          {label}
        </Typography>
      )}

      {value ? (
        /* Preview */
        <Box sx={{ position: 'relative', display: 'inline-block' }}>
          <Box
            sx={{
              position: 'relative',
              width: 160,
              height: 120,
              borderRadius: 0,
              overflow: 'hidden',
              border: '1px solid rgba(17,24,39,0.08)',
              backgroundColor: '#FFF7ED',
            }}
          >
            <Image src={value} alt="Preview" fill sizes="160px" style={{ objectFit: 'cover' }} />
          </Box>
          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
            <Button size="small" variant="outlined" onClick={() => inputRef.current?.click()} disabled={uploading} sx={{ fontSize: '12px', py: 0.5 }}>
              {uploading ? <CircularProgress size={14} /> : 'Replace'}
            </Button>
            {onRemove && (
              <IconButton size="small" onClick={onRemove} sx={{ color: '#DC2626', border: '1px solid rgba(220,38,38,0.3)', borderRadius: 0, p: 0.5 }}>
                <Delete fontSize="small" />
              </IconButton>
            )}
          </Box>
        </Box>
      ) : (
        /* Drop zone */
        <Box
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => !uploading && inputRef.current?.click()}
          sx={{
            border: `2px dashed ${dragOver ? '#EA580C' : 'rgba(17,24,39,0.08)'}`,
            borderRadius: 0,
            p: 3,
            textAlign: 'center',
            cursor: uploading ? 'default' : 'pointer',
            backgroundColor: dragOver ? 'rgba(234,88,12,0.04)' : 'transparent',
            transition: 'all 200ms',
            '&:hover': { borderColor: uploading ? 'rgba(17,24,39,0.08)' : '#EA580C', backgroundColor: 'rgba(234,88,12,0.03)' },
          }}
        >
          {uploading ? (
            <CircularProgress size={28} sx={{ color: '#EA580C' }} />
          ) : (
            <>
              <CloudUpload sx={{ color: '#6B7280', fontSize: 32, mb: 1 }} />
              <Typography sx={{ color: '#6B7280', fontSize: '13px' }}>
                Click or drag image here
              </Typography>
              <Typography sx={{ color: '#9CA3AF', fontSize: '11px', mt: 0.5 }}>
                PNG, JPG, WebP — max 5MB
              </Typography>
            </>
          )}
        </Box>
      )}

      {error && <Typography sx={{ color: '#DC2626', fontSize: '12px', mt: 1 }}>{error}</Typography>}
      {helperText && !error && <Typography sx={{ color: '#6B7280', fontSize: '12px', mt: 1 }}>{helperText}</Typography>}

      <input ref={inputRef} type="file" accept={accept} onChange={handleFileChange} style={{ display: 'none' }} />
    </Box>
  )
}
