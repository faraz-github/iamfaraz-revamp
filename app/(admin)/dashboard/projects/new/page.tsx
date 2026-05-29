import { Box, Typography } from '@mui/material'
import ProjectForm from '@/components/admin/ProjectForm'

export default function NewProjectPage() {
  return (
    <Box>
      <Typography variant="h5" sx={{ color: '#111827', fontWeight: 500, mb: 4 }}>New Project</Typography>
      <Box sx={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(17,24,39,0.08)', borderRadius: 0, p: { xs: 2.5, md: 4 } }}>
        <ProjectForm />
      </Box>
    </Box>
  )
}
