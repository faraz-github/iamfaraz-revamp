import { Box, Typography, Avatar, Rating } from '@mui/material'
import { FormatQuote } from '@mui/icons-material'
import ScrollReveal from './ScrollReveal'
import Container from '@/components/ui/Container'
import GlassShell from '@/components/ui/GlassShell'
import { tokens } from '@/styles/tokens'
import type { Testimonial } from '@/lib/types'
import { getInitials } from '@/lib/utils'

function TestimonialCard({ t, index, feature }: { t: Testimonial; index: number; feature?: boolean }) {
  return (
    <ScrollReveal delay={index * 80}>
      <GlassShell light style={{ height: '100%' }}>
        <Box sx={{ p: { xs: 7, md: feature ? 8 : 8 }, display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', overflow: 'hidden' }}>
          {/* large faded quote-mark flourish */}
          <FormatQuote aria-hidden sx={{
            position: 'absolute', top: { xs: -8, md: -10 }, right: 8,
            fontSize: { xs: 80, md: feature ? 110 : 100 },
            color: tokens.tertiary, opacity: 0.09, transform: 'scaleX(-1)',
          }}/>

          <Rating
            value={5}
            readOnly
            size="small"
            sx={{
              mb: 6, position: 'relative', zIndex: 1,
              '& .MuiRating-iconFilled': { color: tokens.tertiary },
              '& .MuiRating-iconEmpty': { color: 'rgba(17,24,39,0.12)' },
            }}
          />

          <Typography sx={{
            color: tokens.textPrimary,
            fontSize: { xs: '16px', md: feature ? '18px' : '16px' },
            fontWeight: 400,
            lineHeight: 1.65,
            letterSpacing: '-0.005em',
            flexGrow: 1, mb: 8,
            position: 'relative', zIndex: 1,
          }}>
            &ldquo;{t.testimonial_text}&rdquo;
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 4, position: 'relative', zIndex: 1, pt: 6, borderTop: `1px solid ${tokens.border}` }}>
            <Avatar
              src={t.avatar_url || ''}
              alt={t.client_name}
              sx={{
                width: 44, height: 44,
                backgroundColor: t.avatar_url ? 'transparent' : tokens.surfaceDark,
                fontSize: '14px', fontWeight: 600, color: tokens.textOnDark,
                borderRadius: 0, flexShrink: 0,
              }}
            >
              {!t.avatar_url && getInitials(t.client_name)}
            </Avatar>
            <Box>
              <Typography sx={{ color: tokens.textPrimary, fontWeight: 500, fontSize: '14px', lineHeight: 1.3 }}>
                {t.client_name}
              </Typography>
              <Typography sx={{ color: tokens.textMuted, fontSize: '12px', mt: 0.5 }}>
                {t.client_title}
              </Typography>
            </Box>
          </Box>
        </Box>
      </GlassShell>
    </ScrollReveal>
  )
}

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials?.length) return null

  const count = testimonials.length
  const single = count === 1
  // For 3+ use a 3-up grid. For 1-2, constrain so quotes don't run too wide.
  const cols =
    count >= 3 ? { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }
    : count === 2 ? { xs: '1fr', sm: 'repeat(2, 1fr)' }
    : { xs: '1fr' }

  return (
    <Box component="section" sx={{
      py: { xs: 24, md: 36 },
      backgroundColor: '#FAF0DD',
      position: 'relative',
    }}>
      <Container>
        <ScrollReveal>
          <Box sx={{ mb: { xs: 16, md: 24 } }}>
            <Typography variant="overline" sx={{ display: 'block', mb: 5 }}>Client Words</Typography>
            <Typography component="h2" sx={{
              fontSize: { xs: '40px', md: '64px' }, fontWeight: 300,
              color: tokens.textPrimary, letterSpacing: '-0.05em', lineHeight: 1.0,
            }}>
              What they say.
            </Typography>
          </Box>
        </ScrollReveal>

        {/* When there's a single testimonial, cap its width and centre it so the
            quote stays readable instead of stretching the full container. */}
        <Box sx={single ? { maxWidth: 620, mx: 'auto' } : undefined}>
          <Box sx={{ display: 'grid', gridTemplateColumns: cols, gap: 5, alignItems: 'stretch' }}>
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} t={t} index={i} feature={single}/>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
