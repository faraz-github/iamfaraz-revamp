import type { Metadata } from 'next'
import { Box, Typography, Grid } from '@mui/material'
import { Email, Phone, LocationOn, AccessTime } from '@mui/icons-material'
import ContactForm from '@/components/public/ContactForm'
import GlassShell from '@/components/ui/GlassShell'
import Container from '@/components/ui/Container'
import { tokens } from '@/styles/tokens'
import { getPersonalContent } from '@/lib/queries'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch to discuss your project or collaboration.',
}
export const dynamic = 'force-dynamic'

export default async function ContactPage() {
  const personal = await getPersonalContent()

  const infoItems = [
    {
      icon: <Email sx={{ color: tokens.textPrimary, fontSize: 18 }}/>,
      label: 'Email',
      value: personal?.email ?? 'hello@iamfaraz.dev',
      href: `mailto:${personal?.email ?? 'hello@iamfaraz.dev'}`,
    },
    ...(personal?.phone ? [{
      icon: <Phone sx={{ color: tokens.textPrimary, fontSize: 18 }}/>,
      label: 'Phone',
      value: personal.phone,
      href: `tel:${personal.phone}`,
    }] : []),
    {
      icon: <LocationOn sx={{ color: tokens.textPrimary, fontSize: 18 }}/>,
      label: 'Location',
      value: personal?.location ?? 'India · Remote-friendly',
      href: null,
    },
    {
      icon: <AccessTime sx={{ color: tokens.textPrimary, fontSize: 18 }}/>,
      label: 'Response time',
      value: 'Within 24 hours',
      href: null,
    },
  ]

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: tokens.background }}>
      <Box sx={{
        pt: { xs: 28, md: 40 }, pb: { xs: 16, md: 24 },
        borderBottom: '1px solid ' + tokens.border,
      }}>
        <Container>
          <Typography variant="overline" sx={{ display: 'block', mb: 5 }}>Let&apos;s talk</Typography>
          <Typography component="h1" sx={{
            fontSize: { xs: '52px', md: '88px' }, fontWeight: 300,
            color: tokens.textPrimary, letterSpacing: '-0.05em', lineHeight: 1.0,
          }}>
            Get In Touch.
          </Typography>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 16, md: 24 } }}>
        <Container>
          <Grid container spacing={{ xs: 12, md: 20 }} alignItems="flex-start">
            <Grid item xs={12} md={4}>
              <Box sx={{ position: { md: 'sticky' }, top: { md: 96 } }}>
                <Typography sx={{ color: tokens.textSecondary, fontSize: '15px', lineHeight: 1.75, mb: 12 }}>
                  Have a project in mind? I&apos;m currently available for freelance work.
                  Let&apos;s build something great together.
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8, mb: 12 }}>
                  {infoItems.map((item) => (
                    <Box key={item.label} sx={{ display: 'flex', gap: 5, alignItems: 'flex-start' }}>
                      <Box sx={{
                        width: 36, height: 36,
                        backgroundColor: tokens.surface,
                        border: '1px solid ' + tokens.border,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        {item.icon}
                      </Box>
                      <Box>
                        <Typography sx={{ color: tokens.textMuted, fontSize: '11px', mb: 1, textTransform: 'uppercase', letterSpacing: '1px' }}>
                          {item.label}
                        </Typography>
                        {item.href ? (
                          <Box component="a" href={item.href} sx={{
                            color: tokens.textPrimary, fontSize: '14px',
                            transition: 'color 150ms ease', '&:hover': { color: tokens.tertiary },
                          }}>
                            {item.value}
                          </Box>
                        ) : (
                          <Typography sx={{ color: tokens.textPrimary, fontSize: '14px' }}>
                            {item.value}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, pt: 8, borderTop: '1px solid ' + tokens.border }}>
                  <Box className="available-dot" sx={{
                    width: 8, height: 8, borderRadius: '50%',
                    backgroundColor: personal?.availability ? tokens.success : tokens.textMuted,
                    flexShrink: 0,
                  }}/>
                  <Box>
                    <Typography sx={{ color: tokens.textPrimary, fontSize: '14px', fontWeight: 500 }}>
                      {personal?.availability_status ?? 'Available'}
                    </Typography>
                    <Typography sx={{ color: tokens.textMuted, fontSize: '12px', mt: 0.5 }}>
                      for new projects
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={8}>
              <GlassShell>
                <Box sx={{ p: { xs: 6, md: 10 } }}>
                  <Typography sx={{ fontWeight: 500, fontSize: '20px', color: tokens.textPrimary, mb: 8, letterSpacing: '-0.01em' }}>
                    Send a Message
                  </Typography>
                  <ContactForm/>
                </Box>
              </GlassShell>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  )
}
