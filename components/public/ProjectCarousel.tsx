'use client'

import { useState, useCallback } from 'react'
import Image from 'next/image'
import { Box, IconButton, Typography } from '@mui/material'
import { ChevronLeft, ChevronRight } from '@mui/icons-material'
import { tokens } from '@/styles/tokens'
import type { ProjectImage } from '@/lib/types'

interface ProjectCarouselProps {
  images: ProjectImage[]
  title: string
}

export default function ProjectCarousel({ images, title }: ProjectCarouselProps) {
  const [current, setCurrent] = useState(0)

  const prev = useCallback(() => setCurrent((c) => (c - 1 + images.length) % images.length), [images.length])
  const next = useCallback(() => setCurrent((c) => (c + 1) % images.length), [images.length])

  if (!images || images.length === 0) {
    return (
      <Box sx={{
        width: '100%', aspectRatio: '16/9',
        backgroundColor: 'rgba(17,24,39,0.04)',
        border: '1px solid ' + tokens.border,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Typography sx={{ color: tokens.textMuted, fontSize: '14px' }}>No images</Typography>
      </Box>
    )
  }

  if (images.length === 1) {
    return (
      <Box sx={{
        width: '100%', aspectRatio: '16/9', position: 'relative',
        overflow: 'hidden', border: '1px solid ' + tokens.border,
      }}>
        <Image src={images[0].url} alt={images[0].alt ?? title} fill unoptimized
          sizes="(max-width: 600px) 100vw, 80vw" style={{ objectFit: 'cover' }} priority/>
      </Box>
    )
  }

  return (
    <Box sx={{ position: 'relative', userSelect: 'none' }}>
      <Box sx={{
        width: '100%', aspectRatio: '16/9', position: 'relative',
        overflow: 'hidden', border: '1px solid ' + tokens.border,
        backgroundColor: 'rgba(17,24,39,0.04)',
      }}>
        {images.map((img, i) => (
          <Box key={i} sx={{
            position: 'absolute', inset: 0,
            opacity: i === current ? 1 : 0,
            transition: 'opacity 400ms ease-in-out',
            pointerEvents: i === current ? 'auto' : 'none',
          }}>
            <Image src={img.url} alt={img.alt ?? `${title} screenshot ${i + 1}`} fill unoptimized
              sizes="(max-width: 600px) 100vw, 80vw" style={{ objectFit: 'cover' }} priority={i === 0}/>
          </Box>
        ))}

        <IconButton onClick={prev} aria-label="Previous image" sx={{
          position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
          backgroundColor: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)',
          color: tokens.textPrimary, border: '1px solid ' + tokens.border,
          borderRadius: 0, width: 40, height: 40,
          '&:hover': { backgroundColor: tokens.surface, color: tokens.textPrimary },
        }}>
          <ChevronLeft/>
        </IconButton>

        <IconButton onClick={next} aria-label="Next image" sx={{
          position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
          backgroundColor: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)',
          color: tokens.textPrimary, border: '1px solid ' + tokens.border,
          borderRadius: 0, width: 40, height: 40,
          '&:hover': { backgroundColor: tokens.surface, color: tokens.textPrimary },
        }}>
          <ChevronRight/>
        </IconButton>

        <Box sx={{
          position: 'absolute', bottom: 12, right: 12,
          backgroundColor: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)',
          color: tokens.textPrimary, fontSize: '12px', fontWeight: 500,
          px: 3, py: 1, border: '1px solid ' + tokens.border,
        }}>
          {current + 1} / {images.length}
        </Box>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 5 }}>
        {images.map((_, i) => (
          <Box key={i} component="button" onClick={() => setCurrent(i)} aria-label={`Go to image ${i + 1}`} sx={{
            width: i === current ? 24 : 8, height: 8,
            backgroundColor: i === current ? tokens.primary : tokens.borderStrong,
            border: 'none', cursor: 'pointer', padding: 0,
            transition: 'all 300ms cubic-bezier(0.16, 1, 0.3, 1)',
            '&:hover': { backgroundColor: i === current ? tokens.primary : tokens.textMuted },
          }}/>
        ))}
      </Box>

      {images.length >= 3 && (
        <Box sx={{ display: 'flex', gap: 2, mt: 4, overflowX: 'auto', pb: 1 }}>
          {images.map((img, i) => (
            <Box key={i} component="button" onClick={() => setCurrent(i)} sx={{
              position: 'relative', width: 80, height: 52, flexShrink: 0,
              overflow: 'hidden',
              border: i === current ? '2px solid ' + tokens.primary : '2px solid ' + tokens.border,
              cursor: 'pointer', padding: 0,
              transition: 'border-color 150ms ease',
              backgroundColor: 'transparent',
            }}>
              <Image src={img.url} alt={`Thumbnail ${i + 1}`} fill unoptimized sizes="80px" style={{ objectFit: 'cover' }}/>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  )
}
