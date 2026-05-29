'use client'

import { useState } from 'react'
import {
  Box, Typography, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, Button, Dialog, DialogTitle,
  DialogContent, DialogActions, Tabs, Tab, IconButton, Tooltip,
} from '@mui/material'
import { Visibility, Archive, MarkEmailRead, Circle } from '@mui/icons-material'
import type { Contact, ContactStatus } from '@/lib/types'
import { formatRelativeDate } from '@/lib/utils'
import EmptyState from '@/components/ui/EmptyState'
import Toast from '@/components/ui/Toast'

const STATUS_COLORS: Record<ContactStatus, { bg: string; color: string; label: string }> = {
  new: { bg: 'rgba(220,38,38,0.1)', color: '#DC2626', label: 'New' },
  responded: { bg: 'rgba(34,197,94,0.1)', color: '#16A34A', label: 'Responded' },
  archived: { bg: 'rgba(100,116,139,0.1)', color: '#6B7280', label: 'Archived' },
}

export default function ContactsTable({ initialContacts }: { initialContacts: Contact[] }) {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts)
  const [tab, setTab] = useState<'all' | ContactStatus>('all')
  const [selected, setSelected] = useState<Contact | null>(null)
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' })

  const filtered = tab === 'all' ? contacts : contacts.filter((c) => c.status === tab)

  const updateContact = async (id: string, updates: Partial<Contact>) => {
    try {
      const res = await fetch(`/api/contacts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      })
      if (!res.ok) throw new Error('Update failed')
      setContacts((prev) => prev.map((c) => c.id === id ? { ...c, ...updates } : c))
      if (selected?.id === id) setSelected((prev) => prev ? { ...prev, ...updates } : null)
      setToast({ open: true, message: 'Updated successfully', severity: 'success' })
    } catch {
      setToast({ open: true, message: 'Update failed. Please try again.', severity: 'error' })
    }
  }

  const openDialog = (contact: Contact) => {
    setSelected(contact)
    if (!contact.is_read) updateContact(contact.id, { is_read: true })
  }

  const counts = {
    all: contacts.length,
    new: contacts.filter((c) => c.status === 'new').length,
    responded: contacts.filter((c) => c.status === 'responded').length,
    archived: contacts.filter((c) => c.status === 'archived').length,
  }

  return (
    <Box>
      {/* Tabs */}
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3, borderBottom: '1px solid #FFFFFF' }}>
        {(['all', 'new', 'responded', 'archived'] as const).map((t) => (
          <Tab
            key={t}
            value={t}
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
                <Box sx={{ backgroundColor: t === 'new' && counts.new > 0 ? 'rgba(220,38,38,0.15)' : 'rgba(17,24,39,0.08)', color: t === 'new' && counts.new > 0 ? '#DC2626' : '#6B7280', fontSize: '10px', fontWeight: 500, px: 0.8, py: 0.15, borderRadius: 0, lineHeight: 1.6 }}>
                  {counts[t]}
                </Box>
              </Box>
            }
          />
        ))}
      </Tabs>

      {filtered.length === 0 ? (
        <EmptyState variant="contacts" />
      ) : (
        <TableContainer sx={{ backgroundColor: '#FFFFFF', borderRadius: 0, border: '1px solid rgba(17,24,39,0.08)' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Subject</TableCell>
                <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((contact) => (
                <TableRow key={contact.id}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {!contact.is_read && <Circle sx={{ fontSize: 8, color: '#EA580C', flexShrink: 0 }} />}
                      <Box>
                        <Typography sx={{ color: !contact.is_read ? '#111827' : '#111827', fontSize: '14px', fontWeight: !contact.is_read ? 600 : 400 }}>{contact.name}</Typography>
                        <Typography sx={{ color: '#6B7280', fontSize: '12px' }}>{contact.email}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ color: '#4B5563', fontSize: '13px', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{contact.subject}</Typography>
                  </TableCell>
                  <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                    <Typography sx={{ color: '#6B7280', fontSize: '12px' }}>{formatRelativeDate(contact.created_at)}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip label={STATUS_COLORS[contact.status].label} size="small"
                      sx={{ backgroundColor: STATUS_COLORS[contact.status].bg, color: STATUS_COLORS[contact.status].color, fontSize: '11px', fontWeight: 600, height: 22 }} />
                  </TableCell>
                  <TableCell align="right">
                    <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'flex-end' }}>
                      <Tooltip title="View"><IconButton size="small" onClick={() => openDialog(contact)} sx={{ color: '#6B7280', '&:hover': { color: '#EA580C' } }}><Visibility fontSize="small" /></IconButton></Tooltip>
                      {contact.status !== 'responded' && <Tooltip title="Mark Responded"><IconButton size="small" onClick={() => updateContact(contact.id, { status: 'responded' })} sx={{ color: '#6B7280', '&:hover': { color: '#16A34A' } }}><MarkEmailRead fontSize="small" /></IconButton></Tooltip>}
                      {contact.status !== 'archived' && <Tooltip title="Archive"><IconButton size="small" onClick={() => updateContact(contact.id, { status: 'archived' })} sx={{ color: '#6B7280', '&:hover': { color: '#4B5563' } }}><Archive fontSize="small" /></IconButton></Tooltip>}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Detail Dialog */}
      <Dialog open={!!selected} onClose={() => setSelected(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { backgroundColor: '#FFFFFF', borderRadius: 0, border: '1px solid rgba(17,24,39,0.08)' } }}>
        {selected && (
          <>
            <DialogTitle sx={{ color: '#111827', pb: 1 }}>{selected.subject}</DialogTitle>
            <DialogContent>
              <Box sx={{ mb: 2 }}>
                <Typography sx={{ color: '#6B7280', fontSize: '12px' }}>From</Typography>
                <Typography sx={{ color: '#111827', fontSize: '14px', fontWeight: 600 }}>{selected.name}</Typography>
                <Box component="a" href={`mailto:${selected.email}`} sx={{ color: '#EA580C', fontSize: '13px', textDecoration: 'none' }}>{selected.email}</Box>
                {selected.phone && <Typography sx={{ color: '#6B7280', fontSize: '13px', mt: 0.5 }}>{selected.phone}</Typography>}
                <Typography sx={{ color: '#6B7280', fontSize: '12px', mt: 1 }}>{formatRelativeDate(selected.created_at)}</Typography>
              </Box>
              <Box sx={{ backgroundColor: '#FFF7ED', borderLeft: '3px solid #EA580C', p: 2, borderRadius: '0 8px 8px 0' }}>
                <Typography sx={{ color: '#111827', fontSize: '14px', lineHeight: 1.75, whiteSpace: 'pre-wrap' }}>{selected.message}</Typography>
              </Box>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
              <Button onClick={() => setSelected(null)} sx={{ color: '#6B7280' }}>Close</Button>
              {selected.status !== 'responded' && (
                <Button onClick={() => updateContact(selected.id, { status: 'responded' })} variant="contained" size="small">Mark Responded</Button>
              )}
              {selected.status !== 'archived' && (
                <Button onClick={() => { updateContact(selected.id, { status: 'archived' }); setSelected(null) }} variant="outlined" size="small" sx={{ color: '#6B7280', borderColor: 'rgba(17,24,39,0.08)' }}>Archive</Button>
              )}
              <Button component="a" href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`} variant="outlined" size="small">Reply via Email</Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      <Toast open={toast.open} message={toast.message} severity={toast.severity} onClose={() => setToast((t) => ({ ...t, open: false }))} />
    </Box>
  )
}
