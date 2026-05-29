import { Box, Typography } from '@mui/material'
import AboutForm from '@/components/admin/AboutForm'
import { getAboutContent } from '@/lib/queries'
export const dynamic = 'force-dynamic'
export default async function AboutPage() {
  const content = await getAboutContent()
  return (
    <Box>
      <Typography variant="h5" sx={{ color:'#111827',fontWeight:700,mb:1 }}>About Content</Typography>
      <Typography variant="body2" sx={{ color:'#6B7280',mb:4 }}>Edit the text shown in the About section of your portfolio.</Typography>
      <Box sx={{ backgroundColor:'#FFFFFF',border:'1px solid rgba(17,24,39,0.08)',borderRadius:'14px',p:{xs:2.5,md:4} }}>
        <AboutForm content={content} />
      </Box>
    </Box>
  )
}
