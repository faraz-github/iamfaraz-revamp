import { Box, Typography } from '@mui/material'
import SkillForm from '@/components/admin/SkillForm'
export default function NewSkillPage() {
  return (<Box><Typography variant="h5" sx={{ color:'#111827',fontWeight:700,mb:4 }}>New Skill</Typography><Box sx={{ backgroundColor:'#FFFFFF',border:'1px solid rgba(17,24,39,0.08)',borderRadius:'14px',p:{xs:2.5,md:4} }}><SkillForm /></Box></Box>)
}
