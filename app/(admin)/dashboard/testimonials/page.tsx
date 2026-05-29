import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Avatar } from '@mui/material'
import { LinkButton, LinkIconButton } from '@/components/ui/NavLink'
import { Add, Edit, Star } from '@mui/icons-material'
import { getTestimonials } from '@/lib/queries'
import { getInitials } from '@/lib/utils'
import EmptyState from '@/components/ui/EmptyState'
import AdminDeleteButton from '../projects/DeleteButton'
export const dynamic = 'force-dynamic'
export default async function TestimonialsPage() {
  const items = await getTestimonials()
  return (
    <Box>
      <Box sx={{ display:'flex',alignItems:'center',justifyContent:'space-between',mb:3 }}>
        <Typography variant="h5" sx={{ color:'#111827',fontWeight:700 }}>Testimonials</Typography>
        <LinkButton href="/dashboard/testimonials/new" variant="contained" startIcon={<Add />} size="small">New</LinkButton>
      </Box>
      {items.length === 0 ? <EmptyState variant="generic" title="No testimonials yet" ctaLabel="Add First" ctaHref="/dashboard/testimonials/new" /> : (
        <TableContainer sx={{ backgroundColor:'#FFFFFF',borderRadius:'12px',border:'1px solid rgba(17,24,39,0.08)' }}>
          <Table>
            <TableHead><TableRow><TableCell>Client</TableCell><TableCell sx={{ display:{xs:'none',md:'table-cell'} }}>Testimonial</TableCell><TableCell>Featured</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
            <TableBody>
              {items.map((t) => (
                <TableRow key={t.id}>
                  <TableCell>
                    <Box sx={{ display:'flex',alignItems:'center',gap:1.5 }}>
                      <Avatar src={t.avatar_url||''} sx={{ width:36,height:36,fontSize:'13px',backgroundColor:'#EA580C' }}>{!t.avatar_url&&getInitials(t.client_name)}</Avatar>
                      <Box><Typography sx={{ color:'#111827',fontSize:'14px',fontWeight:500 }}>{t.client_name}</Typography><Typography sx={{ color:'#6B7280',fontSize:'12px' }}>{t.client_title}</Typography></Box>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ display:{xs:'none',md:'table-cell'} }}><Typography sx={{ color:'#6B7280',fontSize:'13px',maxWidth:280,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{t.testimonial_text}</Typography></TableCell>
                  <TableCell>{t.featured && <Star sx={{ color:'#EA580C',fontSize:18 }} />}</TableCell>
                  <TableCell align="right">
                    <Box sx={{ display:'flex',gap:0.5,justifyContent:'flex-end' }}>
                      <LinkIconButton size="small" href={`/dashboard/testimonials/${t.id}`} sx={{ color:'#6B7280','&:hover':{color:'#EA580C'} }}><Edit fontSize="small" /></LinkIconButton>
                      <AdminDeleteButton id={t.id} type="testimonials" label={t.client_name} />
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
