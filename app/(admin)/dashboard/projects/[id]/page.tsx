import { notFound } from 'next/navigation'
import { Box, Typography } from '@mui/material'
import ProjectForm from '@/components/admin/ProjectForm'
import { getProjectById } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = await getProjectById(id)
  if (!project) notFound()
  return (
    <Box>
      <Typography variant="h5" sx={{ color: '#111827', fontWeight: 500, mb: 4 }}>Edit Project</Typography>
      <Box sx={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(17,24,39,0.08)', borderRadius: 0, p: { xs: 2.5, md: 4 } }}>
        <ProjectForm project={project} />
      </Box>
    </Box>
  )
}
