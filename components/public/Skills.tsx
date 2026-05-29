import Image from 'next/image'
import { Box, Typography } from '@mui/material'
import ScrollReveal from './ScrollReveal'
import Container from '@/components/ui/Container'
import { tokens } from '@/styles/tokens'
import type { Skill } from '@/lib/types'
import { groupBy } from '@/lib/utils'

const CATEGORY_ORDER = ['Frontend', 'Backend', 'Design', 'Tools', 'Other']

function SkillPill({ skill }: { skill: Skill }) {
  return (
    <Box sx={{
      display: 'flex', alignItems: 'center', gap: 3,
      px: 4, py: 3,
      border: '1px solid ' + tokens.border,
      backgroundColor: tokens.surface,
      transition: 'border-color 150ms ease, background-color 150ms ease',
      cursor: 'default',
      '&:hover': { borderColor: tokens.borderStrong, backgroundColor: 'rgba(255,255,255,0.85)' },
    }}>
      {skill.icon_type === 'image' && skill.icon_url ? (
        <Box sx={{ position: 'relative', width: 18, height: 18, flexShrink: 0 }}>
          <Image src={skill.icon_url} alt={skill.name} fill sizes="18px" style={{ objectFit: 'contain' }}/>
        </Box>
      ) : skill.icon_emoji ? (
        <Box component="span" sx={{ fontSize: 16, lineHeight: 1, flexShrink: 0 }}>{skill.icon_emoji}</Box>
      ) : (
        <Box sx={{
          width: 18, height: 18, flexShrink: 0,
          backgroundColor: 'rgba(17,24,39,0.06)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 9, fontWeight: 600, color: tokens.textMuted,
        }}>
          {skill.name.slice(0, 2).toUpperCase()}
        </Box>
      )}
      <Typography sx={{ color: tokens.textPrimary, fontSize: '13px', fontWeight: 400, whiteSpace: 'nowrap' }}>
        {skill.name}
      </Typography>
    </Box>
  )
}

export default function Skills({ skills }: { skills: Skill[] }) {
  if (!skills?.length) return null
  const grouped    = groupBy(skills, 'category')
  const categories = CATEGORY_ORDER.filter((c) => grouped[c])
  Object.keys(grouped).forEach((c) => { if (!categories.includes(c)) categories.push(c) })

  return (
    <Box component="section" sx={{
      py: { xs: 24, md: 36 },
      backgroundColor: tokens.background,
    }}>
      <Container>
        <ScrollReveal>
          <Box sx={{ mb: { xs: 16, md: 24 } }}>
            <Typography variant="overline" sx={{ display: 'block', mb: 5 }}>Stack</Typography>
            <Typography component="h2" sx={{
              fontSize: { xs: '40px', md: '64px' }, fontWeight: 300,
              color: tokens.textPrimary, letterSpacing: '-0.05em', lineHeight: 1.0,
            }}>
              Technologies I use.
            </Typography>
          </Box>
        </ScrollReveal>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {categories.map((cat, ci) => (
            <ScrollReveal key={cat} delay={ci * 60}>
              <Box sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '160px 1fr' },
                gap: { xs: 4, md: 12 },
                alignItems: 'start',
              }}>
                <Typography sx={{
                  color: tokens.textMuted, fontSize: '12px', fontWeight: 500,
                  letterSpacing: '2px', textTransform: 'uppercase',
                  pt: { md: 3 },
                }}>
                  {cat}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5 }}>
                  {grouped[cat].sort((a, b) => a.order - b.order).map((skill) => (
                    <SkillPill key={skill.id} skill={skill}/>
                  ))}
                </Box>
              </Box>
            </ScrollReveal>
          ))}
        </Box>
      </Container>
    </Box>
  )
}
