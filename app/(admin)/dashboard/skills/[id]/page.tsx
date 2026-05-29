import { notFound } from 'next/navigation'
import { Box, Typography } from '@mui/material'
import SkillForm from '@/components/admin/SkillForm'
import { getSkillById } from '@/lib/queries'
export const dynamic = 'force-dynamic'
export default async function EditSkillPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const item = await getSkillById(id)
  if (!item) notFound()
  return (<Box><Typography variant="h5" sx={{ color:'#111827',fontWeight:700,mb:4 }}>Edit Skill</Typography><Box sx={{ backgroundColor:'#FFFFFF',border:'1px solid rgba(17,24,39,0.08)',borderRadius:'14px',p:{xs:2.5,md:4} }}><SkillForm skill={item} /></Box></Box>)
}
