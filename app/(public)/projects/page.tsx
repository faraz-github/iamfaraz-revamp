import type { Metadata } from 'next'
import { LinkBox } from '@/components/ui/NavLink'
import Image from 'next/image'
import { Box, Typography } from '@mui/material'
import { NorthEast } from '@mui/icons-material'
import BackToTop from '@/components/public/BackToTop'
import ScrollReveal from '@/components/public/ScrollReveal'
import Container from '@/components/ui/Container'
import { tokens } from '@/styles/tokens'
import { getProjects } from '@/lib/queries'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'A showcase of full-stack web development projects — from dashboards to SaaS products.',
}
export const dynamic = 'force-dynamic'

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <>
      <Box sx={{ minHeight: '100vh', backgroundColor: tokens.background }}>
        <Box sx={{
          pt: { xs: 28, md: 40 }, pb: { xs: 16, md: 24 },
          borderBottom: '1px solid ' + tokens.border,
        }}>
          <Container>
            <Typography variant="overline" sx={{ display: 'block', mb: 5 }}>Portfolio</Typography>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
              <Typography component="h1" sx={{
                fontSize: { xs: '52px', md: '88px' }, fontWeight: 300,
                color: tokens.textPrimary, letterSpacing: '-0.05em', lineHeight: 1.0,
              }}>
                All Projects.
              </Typography>
              {projects.length > 0 && (
                <Box sx={{
                  px: 4, py: 2,
                  border: '1px solid ' + tokens.border,
                  display: 'flex', alignItems: 'center', gap: 3,
                }}>
                  <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: tokens.tertiary }}/>
                  <Typography sx={{ color: tokens.textSecondary, fontSize: '13px' }}>
                    {projects.length} project{projects.length !== 1 ? 's' : ''}
                  </Typography>
                </Box>
              )}
            </Box>
          </Container>
        </Box>

        <Box sx={{ py: { xs: 12, md: 20 } }}>
          <Container>
            {projects.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 32 }}>
                <Typography sx={{ color: tokens.textMuted, fontSize: '16px' }}>
                  No projects yet. Check back soon.
                </Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                {projects.map((project, i) => (
                  <ScrollReveal key={project.id} delay={i * 50}>
                    <LinkBox
                      href={`/projects/${project.id}`}
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '1fr 320px' },
                        gap: { xs: 6, md: 16 },
                        alignItems: 'center',
                        py: { xs: 10, md: 14 },
                        borderBottom: '1px solid ' + tokens.border,
                        textDecoration: 'none',
                        cursor: 'pointer',
                        '&:hover .proj-arrow': { opacity: 1, transform: 'translate(0, 0)' },
                        '&:hover .proj-img': { opacity: 1 },
                        '&:hover .proj-title': { color: tokens.textPrimary },
                      }}
                    >
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 6, mb: 3 }}>
                          <Typography sx={{ fontSize: '12px', color: tokens.textMuted, fontWeight: 500, letterSpacing: '0.5px' }}>
                            {String(i + 1).padStart(2, '0')}
                          </Typography>
                          {project.featured && (
                            <Box sx={{
                              px: 2.5, py: 1,
                              backgroundColor: tokens.surfaceDark,
                              fontSize: '10px', fontWeight: 500,
                              color: tokens.textOnDark,
                              letterSpacing: '1px', textTransform: 'uppercase',
                            }}>
                              Featured
                            </Box>
                          )}
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 4 }}>
                          <Typography className="proj-title" sx={{
                            fontSize: { xs: '32px', md: '52px' },
                            fontWeight: 300, color: tokens.textSecondary,
                            letterSpacing: '-0.04em', lineHeight: 1.05,
                            transition: 'color 200ms ease',
                            flex: 1,
                          }}>
                            {project.title}
                          </Typography>
                          <Box className="proj-arrow" sx={{
                            mt: 2, opacity: 0,
                            transform: 'translate(-4px, 4px)',
                            transition: 'all 250ms cubic-bezier(0.16, 1, 0.3, 1)',
                            color: tokens.tertiary, flexShrink: 0,
                            display: { xs: 'none', md: 'block' },
                          }}>
                            <NorthEast sx={{ fontSize: 28 }}/>
                          </Box>
                        </Box>

                        <Typography sx={{
                          color: tokens.textMuted, fontSize: '14px', mt: 3, lineHeight: 1.65,
                          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                        }}>
                          {project.short_description}
                        </Typography>

                        {project.tech_stack?.length > 0 && (
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 5 }}>
                            {project.tech_stack.slice(0, 4).map((t) => (
                              <Box key={t} sx={{
                                px: 2.5, py: 1,
                                border: '1px solid ' + tokens.border,
                                color: tokens.textMuted, fontSize: '11px', fontWeight: 400,
                              }}>
                                {t}
                              </Box>
                            ))}
                          </Box>
                        )}
                      </Box>

                      {project.images?.[0]?.url && (
                        <Box className="proj-img" sx={{
                          position: 'relative',
                          height: { xs: 180, md: 200 },
                          overflow: 'hidden',
                          border: '1px solid ' + tokens.border,
                          backgroundColor: 'rgba(17,24,39,0.04)',
                          opacity: 0.65,
                          transition: 'opacity 250ms ease',
                          display: { xs: 'none', md: 'block' },
                        }}>
                          <Image src={project.images[0].url} alt={project.images[0].alt ?? project.title}
                            fill unoptimized sizes="320px" style={{ objectFit: 'cover' }}/>
                        </Box>
                      )}
                    </LinkBox>
                  </ScrollReveal>
                ))}
              </Box>
            )}
          </Container>
        </Box>
      </Box>
      <BackToTop/>
    </>
  )
}
