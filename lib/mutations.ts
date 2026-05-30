import { revalidatePath } from 'next/cache'
import { supabaseServer } from './supabaseServer'
import { pick } from './utils'
import type {
  Project,
  Testimonial,
  Skill,
  AboutContent,
  PersonalContent,
  ContactStatus,
} from './types'

/**
 * Purge cached renders of the public pages affected by an admin write, so
 * changes appear immediately on the next visit instead of serving stale data.
 * Safe to call from API route handlers (request scope). Wrapped in try/catch
 * so a revalidation hiccup never fails the underlying write.
 */
function revalidatePublic(paths: string[]) {
  for (const p of paths) {
    try { revalidatePath(p) } catch { /* outside request scope — ignore */ }
  }
}

// ─────────────────────────────────────────────
// Field whitelists (see CODEBASE_AUDIT #3)
//
// Incoming request bodies are untrusted: a caller could send `id`,
// `created_at`, `updated_at`, or any other column we control server-side.
// Each write picks ONLY these columns from the body before touching the DB.
// Note: `initials` is intentionally excluded — it's a generated column.
// ─────────────────────────────────────────────
const PROJECT_FIELDS = [
  'title', 'description', 'short_description', 'images', 'image_gallery',
  'featured', 'order', 'tech_stack', 'metrics', 'live_link', 'github_link',
] as const

const TESTIMONIAL_FIELDS = [
  'client_name', 'client_title', 'testimonial_text', 'avatar_url',
  'featured', 'order',
] as const

const SKILL_FIELDS = [
  'name', 'category', 'icon_url', 'icon_type', 'icon_emoji', 'order',
] as const

const PERSONAL_FIELDS = [
  'name', 'title', 'email', 'phone', 'availability', 'availability_status',
  'location', 'social_links',
] as const

// ─────────────────────────────────────────────
// Projects
// ─────────────────────────────────────────────

export async function createProject(input: Record<string, unknown>): Promise<Project> {
  const { data: project, error } = await supabaseServer
    .from('projects')
    .insert([pick(input, PROJECT_FIELDS)])
    .select()
    .single()

  if (error) throw new Error(`Failed to create project: ${error.message}`)
  revalidatePublic(['/', '/projects'])
  return project
}

export async function updateProject(id: string, input: Record<string, unknown>): Promise<Project> {
  const { data: project, error } = await supabaseServer
    .from('projects')
    .update({ ...pick(input, PROJECT_FIELDS), updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(`Failed to update project: ${error.message}`)
  revalidatePublic(['/', '/projects', `/projects/${id}`])
  return project
}

export async function deleteProject(id: string): Promise<void> {
  const { error } = await supabaseServer.from('projects').delete().eq('id', id)
  if (error) throw new Error(`Failed to delete project: ${error.message}`)
  revalidatePublic(['/', '/projects', `/projects/${id}`])
}

// ─────────────────────────────────────────────
// Testimonials
// ─────────────────────────────────────────────

export async function createTestimonial(input: Record<string, unknown>): Promise<Testimonial> {
  const { data: testimonial, error } = await supabaseServer
    .from('testimonials')
    .insert([pick(input, TESTIMONIAL_FIELDS)])
    .select()
    .single()

  if (error) throw new Error(`Failed to create testimonial: ${error.message}`)
  revalidatePublic(['/'])
  return testimonial
}

export async function updateTestimonial(
  id: string,
  input: Record<string, unknown>,
): Promise<Testimonial> {
  const { data: testimonial, error } = await supabaseServer
    .from('testimonials')
    .update({ ...pick(input, TESTIMONIAL_FIELDS), updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(`Failed to update testimonial: ${error.message}`)
  revalidatePublic(['/'])
  return testimonial
}

export async function deleteTestimonial(id: string): Promise<void> {
  const { error } = await supabaseServer.from('testimonials').delete().eq('id', id)
  if (error) throw new Error(`Failed to delete testimonial: ${error.message}`)
  revalidatePublic(['/'])
}

// ─────────────────────────────────────────────
// Skills
// ─────────────────────────────────────────────

export async function createSkill(input: Record<string, unknown>): Promise<Skill> {
  const { data: skill, error } = await supabaseServer
    .from('skills')
    .insert([pick(input, SKILL_FIELDS)])
    .select()
    .single()

  if (error) throw new Error(`Failed to create skill: ${error.message}`)
  revalidatePublic(['/'])
  return skill
}

export async function updateSkill(id: string, input: Record<string, unknown>): Promise<Skill> {
  // Note: `skills` has no `updated_at` column — do not add one here.
  const { data: skill, error } = await supabaseServer
    .from('skills')
    .update(pick(input, SKILL_FIELDS))
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(`Failed to update skill: ${error.message}`)
  revalidatePublic(['/'])
  return skill
}

export async function deleteSkill(id: string): Promise<void> {
  const { error } = await supabaseServer.from('skills').delete().eq('id', id)
  if (error) throw new Error(`Failed to delete skill: ${error.message}`)
  revalidatePublic(['/'])
}

// ─────────────────────────────────────────────
// About Content
// ─────────────────────────────────────────────

export async function upsertAboutSection(section: string, content: string): Promise<AboutContent> {
  const { data, error } = await supabaseServer
    .from('about_content')
    .upsert(
      { section, content, updated_at: new Date().toISOString() },
      { onConflict: 'section' },
    )
    .select()
    .single()

  if (error) throw new Error(`Failed to save about content: ${error.message}`)
  revalidatePublic(['/'])
  return data
}

// ─────────────────────────────────────────────
// Personal Content
// ─────────────────────────────────────────────

export async function upsertPersonalContent(input: Record<string, unknown>): Promise<PersonalContent> {
  // Get existing record id (if any)
  const { data: existing } = await supabaseServer
    .from('personal_content')
    .select('id')
    .limit(1)
    .single()

  const payload = { ...pick(input, PERSONAL_FIELDS), updated_at: new Date().toISOString() }

  if (existing?.id) {
    const { data: updated, error } = await supabaseServer
      .from('personal_content')
      .update(payload)
      .eq('id', existing.id)
      .select()
      .single()

    if (error) throw new Error(`Failed to update personal content: ${error.message}`)
    revalidatePublic(['/', '/contact'])
    return updated
  } else {
    const { data: created, error } = await supabaseServer
      .from('personal_content')
      .insert([payload])
      .select()
      .single()

    if (error) throw new Error(`Failed to create personal content: ${error.message}`)
    revalidatePublic(['/', '/contact'])
    return created
  }
}

// ─────────────────────────────────────────────
// Contacts
// ─────────────────────────────────────────────

export async function updateContactStatus(id: string, status: ContactStatus): Promise<void> {
  const { error } = await supabaseServer
    .from('contacts')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (error) throw new Error(`Failed to update contact status: ${error.message}`)
}

export async function markContactRead(id: string): Promise<void> {
  const { error } = await supabaseServer
    .from('contacts')
    .update({ is_read: true, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (error) throw new Error(`Failed to mark contact as read: ${error.message}`)
}

export async function deleteContact(id: string): Promise<void> {
  const { error } = await supabaseServer.from('contacts').delete().eq('id', id)
  if (error) throw new Error(`Failed to delete contact: ${error.message}`)
}

// ─────────────────────────────────────────────
// Admin Users
// ─────────────────────────────────────────────

export async function updateLastLogin(id: string): Promise<void> {
  const { error } = await supabaseServer
    .from('admin_users')
    .update({ last_login: new Date().toISOString() })
    .eq('id', id)

  if (error) console.error('Failed to update last_login:', error.message)
  // Non-critical, don't throw
}

// ─────────────────────────────────────────────
// App settings
// ─────────────────────────────────────────────

export async function setSetting(key: string, value: string): Promise<void> {
  const { error } = await supabaseServer
    .from('app_settings')
    .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' })

  if (error) throw new Error(`Failed to save setting "${key}": ${error.message}`)
}
