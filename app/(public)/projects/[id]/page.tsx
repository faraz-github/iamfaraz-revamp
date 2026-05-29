import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { LinkButton } from '@/components/ui/NavLink'
import { Box, Typography, Button } from '@mui/material'
import { GitHub, OpenInNew, ArrowBack } from '@mui/icons-material'
import ProjectCarousel from '@/components/public/ProjectCarousel'
import Breadcrumbs from '@/components/public/Breadcrumbs'
import GlassShell from '@/components/ui/GlassShell'
import { tokens } from '@/styles/tokens'
import { getProjectById, getProjects } from '@/lib/queries'

// Next.js 16: `params` is now a Promise and must be awaited.
interface Props { params: Promise<{ id: string }> }

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const project = await getProjectById(id)
  if (!project) return { title: 'Project Not Found' }
  return {
    title: project.title,
    description: project.short_description,
    openGraph: {
      title: project.title,
      description: project.short_description,
      images: project.images?.[0]?.url ? [{ url: project.images[0].url }] : [],
    },
  }
}

export const dynamic = 'force-dynamic'

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params
  const project = await getProjectById(id)
  if (!project) notFound()

  const hasMetrics = project.metrics && Object.keys(project.metrics).length > 0

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: tokens.background }}>
      <Box sx={{
        maxWidth: 1280, mx: 'auto',
        px: { xs: 6, sm: 10, md: 16, lg: 20 },
        pt: { xs: 24, md: 32 }, pb: { xs: 20, md: 32 },
      }}>
        <LinkButton href="/projects" startIcon={<ArrowBack sx={{ fontSize: '14px !important' }}/>} variant="text"
          sx={{ color: tokens.textSecondary, mb: 6, fontSize: '13px', fontWeight: 400, '&:hover': { color: tokens.textPrimary, backgroundColor: 'transparent' } }}>
          All Projects
        </LinkButton>

        <Breadcrumbs items={[{ label: 'Projects', href: '/projects' }, { label: project.title }]}/>

        <Box sx={{ mb: 12 }}>
          {project.featured && (
            <Box sx={{ display: 'inline-flex', mb: 5, px: 3, py: 1, backgroundColor: tokens.surfaceDark }}>
              <Typography sx={{ color: tokens.textOnDark, fontSize: '10px', fontWeight: 500, letterSpacing: '1px', textTransform: 'uppercase' }}>
                Featured
              </Typography>
            </Box>
          )}
          <Typography component="h1" sx={{
            fontSize: { xs: '40px', md: '72px' }, fontWeight: 300,
            color: tokens.textPrimary, letterSpacing: '-0.05em', lineHeight: 1.05, mb: 6,
          }}>
            {project.title}
          </Typography>

          {project.tech_stack?.length > 0 && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 7 }}>
              {project.tech_stack.map((tech) => (
                <Box key={tech} sx={{
                  px: 3, py: 1.5, border: '1px solid ' + tokens.border,
                  color: tokens.textSecondary, fontSize: '12px', fontWeight: 400,
                }}>
                  {tech}
                </Box>
              ))}
            </Box>
          )}

          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
            {project.live_link && (
              <Button component="a" href={project.live_link} target="_blank" rel="noopener noreferrer"
                variant="contained" size="small" startIcon={<OpenInNew sx={{ fontSize: '14px !important' }}/>}>
                Live Site
              </Button>
            )}
            {project.github_link && (
              <Button component="a" href={project.github_link} target="_blank" rel="noopener noreferrer"
                variant="outlined" size="small" startIcon={<GitHub sx={{ fontSize: '14px !important' }}/>}>
                View Code
              </Button>
            )}
          </Box>
        </Box>

        {project.images?.length > 0 && (
          <Box sx={{ mb: 16 }}>
            <ProjectCarousel images={project.images} title={project.title}/>
          </Box>
        )}

        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 280px' },
          gap: { xs: 12, md: 20 }, alignItems: 'start',
        }}>
          <Box>
            <Typography sx={{ fontWeight: 500, fontSize: '20px', color: tokens.textPrimary, mb: 6, letterSpacing: '-0.01em' }}>
              About this project
            </Typography>
            <Typography sx={{ color: tokens.textSecondary, lineHeight: 1.75, fontSize: '16px', whiteSpace: 'pre-line' }}>
              {project.description}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {hasMetrics && (
              <GlassShell light>
                <Box sx={{ p: 6 }}>
                  <Typography variant="overline" sx={{ display: 'block', mb: 6 }}>Results</Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <Box key={key} sx={{ borderBottom: '1px solid ' + tokens.border, pb: 5, '&:last-child': { borderBottom: 'none', pb: 0 } }}>
                        <Typography sx={{ fontWeight: 300, fontSize: '32px', color: tokens.textPrimary, lineHeight: 1, letterSpacing: '-0.04em' }}>
                          {value}
                        </Typography>
                        <Typography sx={{ color: tokens.textMuted, fontSize: '12px', mt: 1.5 }}>{key}</Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </GlassShell>
            )}

            <GlassShell light>
              <Box sx={{ p: 6 }}>
                <Typography variant="overline" sx={{ display: 'block', mb: 6 }}>Details</Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {project.tech_stack?.length > 0 && (
                    <Box>
                      <Typography sx={{ color: tokens.textMuted, fontSize: '11px', mb: 1.5, letterSpacing: '1px', textTransform: 'uppercase' }}>
                        Stack
                      </Typography>
                      <Typography sx={{ color: tokens.textPrimary, fontSize: '13px' }}>
                        {project.tech_stack.join(', ')}
                      </Typography>
                    </Box>
                  )}
                  {project.live_link && (
                    <Box>
                      <Typography sx={{ color: tokens.textMuted, fontSize: '11px', mb: 1.5, letterSpacing: '1px', textTransform: 'uppercase' }}>
                        Live URL
                      </Typography>
                      <Box component="a" href={project.live_link} target="_blank" rel="noopener noreferrer" sx={{
                        color: tokens.tertiary, fontSize: '13px', wordBreak: 'break-all',
                        borderBottom: '1px solid ' + tokens.tertiary,
                        '&:hover': { color: tokens.tertiaryDeep, borderBottomColor: tokens.tertiaryDeep },
                      }}>
                        {project.live_link}
                      </Box>
                    </Box>
                  )}
                </Box>
              </Box>
            </GlassShell>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
