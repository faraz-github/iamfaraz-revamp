import { Box, Typography } from '@mui/material'
import PersonalForm from '@/components/admin/PersonalForm'
import { getPersonalContent } from '@/lib/queries'
export const dynamic = 'force-dynamic'
export default async function PersonalPage() {
  const personal = await getPersonalContent()
  return (
    <Box>
      <Typography variant="h5" sx={{ color:'#111827',fontWeight:700,mb:1 }}>Personal Info</Typography>
      <Typography variant="body2" sx={{ color:'#6B7280',mb:4 }}>This data powers your hero section, contact page, and navigation badge.</Typography>
      <Box sx={{ backgroundColor:'#FFFFFF',border:'1px solid rgba(17,24,39,0.08)',borderRadius:'14px',p:{xs:2.5,md:4} }}>
        <PersonalForm personal={personal} />
      </Box>
    </Box>
  )
}
