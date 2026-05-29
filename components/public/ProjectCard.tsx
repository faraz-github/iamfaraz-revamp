'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Box, Typography } from '@mui/material'
import { NorthEast, GitHub } from '@mui/icons-material'
import GlassShell from '@/components/ui/GlassShell'
import { tokens } from '@/styles/tokens'
import type { Project } from '@/lib/types'

export default function ProjectCard({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false)
  const thumbnail = project.images?.[0]?.url ?? null

  return (
    <Box
      component={Link}
      href={`/projects/${project.id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      sx={{
        display: 'block',
        textDecoration: 'none',
        transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      <GlassShell light style={{ height: '100%' }} bodyStyle={{ display: 'flex', flexDirection: 'column' }}>
        <Box sx={{
          position: 'relative', height: 220,
          backgroundColor: 'rgba(17,24,39,0.04)',
          overflow: 'hidden',
          borderBottom: '1px solid ' + tokens.border,
        }}>
          {thumbnail ? (
            <Image
              src={thumbnail}
              alt={project.images[0]?.alt ?? project.title}
              fill unoptimized
              sizes="(max-width:600px) 100vw, (max-width:960px) 50vw, 33vw"
              style={{
                objectFit: 'cover',
                transition: 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
                transform: hovered ? 'scale(1.04)' : 'scale(1)',
              }}
            />
          ) : (
            <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography sx={{ fontWeight: 300, fontSize: 64, color: 'rgba(17,24,39,0.12)', letterSpacing: '-0.05em' }}>
                {project.title.slice(0, 2).toUpperCase()}
              </Typography>
            </Box>
          )}

          {project.featured && (
            <Box sx={{
              position: 'absolute', top: 12, left: 12,
              backgroundColor: tokens.surfaceDark, color: tokens.textOnDark,
              fontSize: '10px', fontWeight: 500,
              px: 3, py: 1.5,
              letterSpacing: '1px', textTransform: 'uppercase',
            }}>
              Featured
            </Box>
          )}

          <Box sx={{
            position: 'absolute', top: 12, right: 12,
            width: 36, height: 36,
            backgroundColor: 'rgba(255,255,255,0.85)',
            backdropFilter: 'blur(8px)',
            border: '1px solid ' + tokens.border,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: tokens.textPrimary,
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'scale(1)' : 'scale(0.85)',
            transition: 'all 250ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}>
            <NorthEast sx={{ fontSize: 16 }}/>
          </Box>
        </Box>

        <Box sx={{ p: 6, flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Typography sx={{
            fontWeight: 500, fontSize: '17px', color: tokens.textPrimary,
            mb: 2, lineHeight: 1.3, letterSpacing: '-0.01em',
          }}>
            {project.title}
          </Typography>
          <Typography sx={{
            color: tokens.textSecondary, fontSize: '13px', lineHeight: '20px', mb: 6,
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
            flex: 1,
          }}>
            {project.short_description}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 3 }}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              {project.tech_stack?.slice(0, 3).map((t) => (
                <Box key={t} sx={{
                  px: 2.5, py: 1,
                  border: '1px solid ' + tokens.border,
                  color: tokens.textMuted, fontSize: '11px', fontWeight: 400,
                }}>
                  {t}
                </Box>
              ))}
            </Box>
            {project.github_link && (
              <Box
                component="a"
                href={project.github_link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                sx={{
                  color: tokens.textMuted, display: 'flex',
                  transition: 'color 150ms ease',
                  '&:hover': { color: tokens.textPrimary },
                }}
              >
                <GitHub sx={{ fontSize: 16 }}/>
              </Box>
            )}
          </Box>
        </Box>
      </GlassShell>
    </Box>
  )
}
