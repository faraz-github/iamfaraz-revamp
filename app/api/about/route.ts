import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabaseServer'
import { isAuthed } from '@/lib/auth'
import { upsertAboutSection } from '@/lib/mutations'

export async function GET() {
  const { data, error } = await supabaseServer.from('about_content').select('*').order('section')
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data })
}

export async function POST(req: NextRequest) {
  if (!isAuthed(req)) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })

  let body: { section?: unknown; content?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { section, content } = body
  if (typeof section !== 'string' || typeof content !== 'string' || !section || !content) {
    return NextResponse.json({ error: 'section and content are required' }, { status: 400 })
  }

  try {
    const data = await upsertAboutSection(section, content)
    return NextResponse.json({ data })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to save about content'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
