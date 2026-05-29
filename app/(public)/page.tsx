import type { Metadata } from 'next'
import { Box, Typography } from '@mui/material'
import { LinkButton } from '@/components/ui/NavLink'
import { ArrowForward } from '@mui/icons-material'
import Hero from '@/components/public/Hero'
import ProjectCard from '@/components/public/ProjectCard'
import MarqueeTicker from '@/components/public/MarqueeTicker'
import Testimonials from '@/components/public/Testimonials'
import Skills from '@/components/public/Skills'
import ContactCTA from '@/components/public/ContactCTA'
import BackToTop from '@/components/public/BackToTop'
import ScrollReveal from '@/components/public/ScrollReveal'
import ParticleField from '@/components/public/ParticleField'
import Container from '@/components/ui/Container'
import { tokens } from '@/styles/tokens'
import {
  getPersonalContent, getFeaturedProjects, getFeaturedTestimonials,
  getSkills, getAboutSection,
} from '@/lib/queries'

export const metadata: Metadata = {
  title: 'Faraz Ahmad — Full-Stack Developer & Designer',
  description: 'I design it. I build it. I ship it.',
}
export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [personal, featuredProjects, testimonials, skills, aboutMain] = await Promise.all([
    getPersonalContent(), getFeaturedProjects(), getFeaturedTestimonials(), getSkills(), getAboutSection('main'),
  ])

  return (
    <>
      <Hero personal={personal}/>
      <MarqueeTicker/>

      {featuredProjects.length > 0 && (
        <Box component="section" sx={{
          py: { xs: 24, md: 36 },
          backgroundColor: tokens.background,
        }}>
          <Container>
            <ScrollReveal>
              <Box sx={{
                display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
                mb: { xs: 16, md: 24 }, flexWrap: 'wrap', gap: 6,
              }}>
                <Box>
                  <Typography variant="overline" sx={{ display: 'block', mb: 5 }}>Selected Work</Typography>
                  <Typography component="h2" sx={{
                    fontSize: { xs: '40px', md: '64px' }, fontWeight: 300,
                    color: tokens.textPrimary, letterSpacing: '-0.05em', lineHeight: 1.0,
                  }}>
                    Recent Projects.
                  </Typography>
                </Box>
                <LinkButton href="/projects" variant="outlined" endIcon={<ArrowForward sx={{ fontSize: '14px !important' }}/>} size="small">
                  View All
                </LinkButton>
              </Box>
            </ScrollReveal>

            <Box sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
              gap: 5,
            }}>
              {featuredProjects.map((p, i) => (
                <ScrollReveal key={p.id} delay={i * 80}>
                  <ProjectCard project={p}/>
                </ScrollReveal>
              ))}
            </Box>
          </Container>
        </Box>
      )}

      {aboutMain?.content && (
        <Box component="section" sx={{
          py: { xs: 24, md: 36 },
          backgroundColor: '#FAF0DD',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Interactive connected-node network on the right — drifts, and
              links/nodes brighten and pull toward the cursor. */}
          <ParticleField/>

          <Container sx={{ position: 'relative', zIndex: 1 }}>
            <Box sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
              gap: { xs: 12, lg: 32 },
              alignItems: 'center',
            }}>
              <ScrollReveal>
                <Typography variant="overline" sx={{ display: 'block', mb: 5 }}>About</Typography>
                <Typography component="h2" sx={{
                  fontSize: { xs: '44px', md: '72px' }, fontWeight: 300,
                  color: tokens.textPrimary, letterSpacing: '-0.05em', lineHeight: 1.0,
                  textShadow: { xs: '0 0 16px #FAF0DD, 0 0 6px #FAF0DD', lg: 'none' },
                }}>
                  Building products people use.
                </Typography>
                <Typography sx={{ color: tokens.textSecondary, fontSize: '17px', lineHeight: 1.75, mt: 10, mb: 12, maxWidth: 460, textShadow: { xs: '0 0 12px #FAF0DD, 0 0 5px #FAF0DD', lg: 'none' } }}>
                  {aboutMain.content}
                </Typography>
                <Box sx={{ display: 'flex', gap: 14 }}>
                  {[{ v: '3+', l: 'years experience' }, { v: '10+', l: 'products shipped' }].map((s) => (
                    <Box key={s.l}>
                      <Typography sx={{
                        fontWeight: 300, fontSize: '40px', color: tokens.textPrimary,
                        lineHeight: 1, letterSpacing: '-0.04em',
                      }}>{s.v}</Typography>
                      <Typography sx={{ color: tokens.textMuted, fontSize: '13px', mt: 2 }}>{s.l}</Typography>
                    </Box>
                  ))}
                </Box>
              </ScrollReveal>

              {/* right column intentionally empty on desktop — the >_ mark
                  in the particle field occupies this space behind the content. */}
              <Box aria-hidden sx={{ display: { xs: 'none', lg: 'block' }, minHeight: 400 }}/>
            </Box>
          </Container>
        </Box>
      )}

      <Testimonials testimonials={testimonials}/>
      <Skills skills={skills}/>
      <ContactCTA/>
      <BackToTop/>
    </>
  )
}
