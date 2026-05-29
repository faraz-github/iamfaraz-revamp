import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from '@mui/material'
import { LinkButton, LinkIconButton } from '@/components/ui/NavLink'
import Image from 'next/image'
import { Add, Edit } from '@mui/icons-material'
import { getSkills } from '@/lib/queries'
import EmptyState from '@/components/ui/EmptyState'
import AdminDeleteButton from '../projects/DeleteButton'
export const dynamic = 'force-dynamic'
export default async function SkillsPage() {
  const items = await getSkills()
  return (
    <Box>
      <Box sx={{ display:'flex',alignItems:'center',justifyContent:'space-between',mb:3 }}>
        <Typography variant="h5" sx={{ color:'#111827',fontWeight:700 }}>Skills</Typography>
        <LinkButton href="/dashboard/skills/new" variant="contained" startIcon={<Add />} size="small">New</LinkButton>
      </Box>
      {items.length === 0 ? <EmptyState variant="generic" title="No skills yet" ctaLabel="Add First" ctaHref="/dashboard/skills/new" /> : (
        <TableContainer sx={{ backgroundColor:'#FFFFFF',borderRadius:'12px',border:'1px solid rgba(17,24,39,0.08)' }}>
          <Table>
            <TableHead><TableRow><TableCell>Icon</TableCell><TableCell>Name</TableCell><TableCell>Category</TableCell><TableCell>Order</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
            <TableBody>
              {items.map((s) => (
                <TableRow key={s.id}>
                  <TableCell>
                    {s.icon_type==='image'&&s.icon_url ? (
                      <Box sx={{ position:'relative',width:28,height:28 }}><Image src={s.icon_url} alt={s.name} fill sizes="28px" style={{ objectFit:'contain' }} /></Box>
                    ) : <Box sx={{ fontSize:22 }}>{s.icon_emoji||'—'}</Box>}
                  </TableCell>
                  <TableCell><Typography sx={{ color:'#111827',fontSize:'14px',fontWeight:500 }}>{s.name}</Typography></TableCell>
                  <TableCell><Chip label={s.category} size="small" sx={{ backgroundColor:'rgba(17,24,39,0.08)',color:'#4B5563',fontSize:'11px',height:20 }} /></TableCell>
                  <TableCell><Typography sx={{ color:'#6B7280',fontSize:'13px' }}>{s.order}</Typography></TableCell>
                  <TableCell align="right">
                    <Box sx={{ display:'flex',gap:0.5,justifyContent:'flex-end' }}>
                      <LinkIconButton size="small" href={`/dashboard/skills/${s.id}`} sx={{ color:'#6B7280','&:hover':{color:'#EA580C'} }}><Edit fontSize="small" /></LinkIconButton>
                      <AdminDeleteButton id={s.id} type="skills" label={s.name} />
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
