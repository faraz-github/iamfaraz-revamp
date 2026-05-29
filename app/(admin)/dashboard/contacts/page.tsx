import { Box, Typography } from '@mui/material'
import ContactsTable from '@/components/admin/ContactsTable'
import { getContacts } from '@/lib/queries'
export const dynamic = 'force-dynamic'
export default async function ContactsPage() {
  const contacts = await getContacts()
  return (
    <Box>
      <Typography variant="h5" sx={{ color:'#111827',fontWeight:700,mb:1 }}>Contact Messages</Typography>
      <Typography variant="body2" sx={{ color:'#6B7280',mb:4 }}>Messages submitted through your contact form.</Typography>
      <ContactsTable initialContacts={contacts} />
    </Box>
  )
}
