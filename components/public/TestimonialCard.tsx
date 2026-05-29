import { Box, Avatar, Typography, Rating } from '@mui/material'
import GlassShell from '@/components/ui/GlassShell'
import { tokens } from '@/styles/tokens'
import type { Testimonial } from '@/lib/types'
import { getInitials } from '@/lib/utils'

interface TestimonialCardProps {
  testimonial: Testimonial
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const initials = getInitials(testimonial.client_name)

  return (
    <GlassShell light style={{ height: '100%' }}>
      <Box sx={{ p: { xs: 6, md: 8 }, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Rating
          value={5}
          readOnly
          size="small"
          sx={{
            mb: 5,
            '& .MuiRating-iconFilled': { color: tokens.tertiary },
            '& .MuiRating-iconEmpty':  { color: 'rgba(17,24,39,0.12)' },
          }}
        />
        <Typography sx={{ color: tokens.textSecondary, fontSize: '14px', lineHeight: 1.7, flexGrow: 1, mb: 6 }}>
          &ldquo;{testimonial.testimonial_text}&rdquo;
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Avatar
            src={testimonial.avatar_url || ''}
            alt={testimonial.client_name}
            sx={{
              width: 42, height: 42, borderRadius: 0,
              backgroundColor: testimonial.avatar_url ? 'transparent' : tokens.surfaceDark,
              fontSize: '14px', fontWeight: 600, color: tokens.textOnDark,
              flexShrink: 0,
            }}
          >
            {!testimonial.avatar_url && initials}
          </Avatar>
          <Box>
            <Typography sx={{ color: tokens.textPrimary, fontWeight: 500, fontSize: '14px', lineHeight: 1.3 }}>
              {testimonial.client_name}
            </Typography>
            <Typography sx={{ color: tokens.textMuted, fontSize: '12px', lineHeight: 1.3, mt: 0.5 }}>
              {testimonial.client_title}
            </Typography>
          </Box>
        </Box>
      </Box>
    </GlassShell>
  )
}
