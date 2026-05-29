import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabaseServer'
import { isAuthed } from '@/lib/auth'
import { updateContactStatus, markContactRead } from '@/lib/mutations'
import type { ContactStatus } from '@/lib/types'

const CONTACT_STATUSES: ContactStatus[] = ['new', 'responded', 'archived']

// Next.js 16: `params` is now a Promise and must be awaited.
type RouteContext = { params: Promise<{ id: string }> }

export async function GET(req: NextRequest, { params }: RouteContext) {
  if (!isAuthed(req)) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  const { id } = await params
  const { data, error } = await supabaseServer.from('contacts').select('*').eq('id', id).single()
  if (error) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ data })
}

export async function PATCH(req: NextRequest, { params }: RouteContext) {
  if (!isAuthed(req)) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  const { id } = await params

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  // Whitelist: only `status` and `is_read` may be changed by an admin.
  const hasStatus = typeof body.status === 'string'
  const wantsRead = body.is_read === true

  if (!hasStatus && !wantsRead) {
    return NextResponse.json({ error: 'No valid fields to update' }, { status: 400 })
  }

  if (hasStatus && !CONTACT_STATUSES.includes(body.status as ContactStatus)) {
    return NextResponse.json({ error: 'Invalid status value' }, { status: 400 })
  }

  try {
    if (hasStatus) await updateContactStatus(id, body.status as ContactStatus)
    if (wantsRead) await markContactRead(id)
    return NextResponse.json({ success: true })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update contact'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
