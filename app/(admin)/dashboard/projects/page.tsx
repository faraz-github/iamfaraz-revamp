// app/(admin)/dashboard/projects/page.tsx
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from '@mui/material'
import { LinkButton, LinkIconButton } from '@/components/ui/NavLink'
import { Add, Edit, Star } from '@mui/icons-material'
import { getProjects } from '@/lib/queries'
import EmptyState from '@/components/ui/EmptyState'
import AdminDeleteButton from './DeleteButton'

export const dynamic = 'force-dynamic'

export default async function ProjectsListPage() {
  const projects = await getProjects()
  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5" sx={{ color: '#111827', fontWeight: 500 }}>Projects</Typography>
        <LinkButton href="/dashboard/projects/new" variant="contained" startIcon={<Add />} size="small">New Project</LinkButton>
      </Box>
      {projects.length === 0 ? <EmptyState variant="projects" ctaLabel="Add First Project" ctaHref="/dashboard/projects/new" /> : (
        <TableContainer sx={{ backgroundColor: '#FFFFFF', borderRadius: 0, border: '1px solid rgba(17,24,39,0.08)' }}>
          <Table>
            <TableHead><TableRow><TableCell>Title</TableCell><TableCell>Featured</TableCell><TableCell>Order</TableCell><TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Stack</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
            <TableBody>
              {projects.map((p) => (
                <TableRow key={p.id}>
                  <TableCell><Typography sx={{ color: '#111827', fontSize: '14px', fontWeight: 500 }}>{p.title}</Typography></TableCell>
                  <TableCell>{p.featured && <Star sx={{ color: '#EA580C', fontSize: 18 }} />}</TableCell>
                  <TableCell><Typography sx={{ color: '#6B7280', fontSize: '13px' }}>{p.order}</Typography></TableCell>
                  <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                    <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>{p.tech_stack?.slice(0, 3).map((t) => <Chip key={t} label={t} size="small" sx={{ fontSize: '10px', height: 20, backgroundColor: 'rgba(17,24,39,0.08)', color: '#4B5563' }} />)}</Box>
                  </TableCell>
                  <TableCell align="right">
                    <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'flex-end' }}>
                      <LinkIconButton size="small" href={`/dashboard/projects/${p.id}`} sx={{ color: '#6B7280', '&:hover': { color: '#EA580C' } }}><Edit fontSize="small" /></LinkIconButton>
                      <AdminDeleteButton id={p.id} type="projects" />
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  )
}
