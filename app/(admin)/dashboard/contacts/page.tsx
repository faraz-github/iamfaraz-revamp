import { Box, Typography } from '@mui/material'
import ContactsTable from '@/components/admin/ContactsTable'
import AutoReplyToggle from '@/components/admin/AutoReplyToggle'
import { getContacts, getSetting } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export default async function ContactsPage() {
  const [contacts, autoReplySetting] = await Promise.all([
    getContacts(),
    getSetting('user_auto_reply_enabled'),
  ])

  return (
    <Box>
      <Typography variant="h5" sx={{ color: '#111827', fontWeight: 700, mb: 1 }}>
        Contact Messages
      </Typography>
      <Typography variant="body2" sx={{ color: '#6B7280', mb: 4 }}>
        Messages submitted through your contact form.
      </Typography>
      <AutoReplyToggle initialEnabled={autoReplySetting === 'true'} />
      <ContactsTable initialContacts={contacts} />
    </Box>
  )
}
