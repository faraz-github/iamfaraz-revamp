import { NextRequest, NextResponse } from 'next/server'
import { isAuthed } from '@/lib/auth'
import { getAllSettings } from '@/lib/queries'
import { setSetting } from '@/lib/mutations'

export async function GET(req: NextRequest) {
  if (!isAuthed(req)) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  try {
    const data = await getAllSettings()
    return NextResponse.json({ data })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load settings'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  if (!isAuthed(req)) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })

  let body: { key?: unknown; value?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (typeof body.key !== 'string' || typeof body.value !== 'string') {
    return NextResponse.json({ error: '`key` and `value` are required strings' }, { status: 400 })
  }

  try {
    await setSetting(body.key, body.value)
    return NextResponse.json({ success: true })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to save setting'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
