// All queries use supabaseServer (service role).
// These functions are called ONLY from server components and API routes — never from the browser.
// The anon client (lib/supabase.ts) is reserved for future client-side real-time use only.

import { supabaseServer } from './supabaseServer'
import type {
  Project,
  Testimonial,
  Skill,
  AboutContent,
  PersonalContent,
  Contact,
  DashboardStats,
} from './types'

// ─────────────────────────────────────────────
// Projects
// ─────────────────────────────────────────────

export async function getProjects(): Promise<Project[]> {
  const { data, error } = await supabaseServer
    .from('projects')
    .select('*')
    .order('order', { ascending: true })

  if (error) {
    console.error('getProjects error:', error.message)
    return []
  }
  return data ?? []
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const { data, error } = await supabaseServer
    .from('projects')
    .select('*')
    .eq('featured', true)
    .order('order', { ascending: true })
    .limit(6)

  if (error) {
    console.error('getFeaturedProjects error:', error.message)
    return []
  }
  return data ?? []
}

export async function getProjectById(id: string): Promise<Project | null> {
  const { data, error } = await supabaseServer
    .from('projects')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    console.error('getProjectById error:', error.message)
    return null
  }
  return data
}

// ─────────────────────────────────────────────
// Testimonials
// ─────────────────────────────────────────────

export async function getTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabaseServer
    .from('testimonials')
    .select('*')
    .order('order', { ascending: true })

  if (error) {
    console.error('getTestimonials error:', error.message)
    return []
  }
  return data ?? []
}

export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabaseServer
    .from('testimonials')
    .select('*')
    .eq('featured', true)
    .order('order', { ascending: true })
    .limit(6)

  if (error) {
    console.error('getFeaturedTestimonials error:', error.message)
    return []
  }
  return data ?? []
}

export async function getTestimonialById(id: string): Promise<Testimonial | null> {
  const { data, error } = await supabaseServer
    .from('testimonials')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    console.error('getTestimonialById error:', error.message)
    return null
  }
  return data
}

// ─────────────────────────────────────────────
// Skills
// ─────────────────────────────────────────────

export async function getSkills(): Promise<Skill[]> {
  const { data, error } = await supabaseServer
    .from('skills')
    .select('*')
    .order('order', { ascending: true })

  if (error) {
    console.error('getSkills error:', error.message)
    return []
  }
  return data ?? []
}

export async function getSkillById(id: string): Promise<Skill | null> {
  const { data, error } = await supabaseServer
    .from('skills')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    console.error('getSkillById error:', error.message)
    return null
  }
  return data
}

// ─────────────────────────────────────────────
// About Content
// ─────────────────────────────────────────────

export async function getAboutContent(): Promise<AboutContent[]> {
  const { data, error } = await supabaseServer
    .from('about_content')
    .select('*')
    .order('section', { ascending: true })

  if (error) {
    console.error('getAboutContent error:', error.message)
    return []
  }
  return data ?? []
}

export async function getAboutSection(section: string): Promise<AboutContent | null> {
  const { data, error } = await supabaseServer
    .from('about_content')
    .select('*')
    .eq('section', section)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    console.error('getAboutSection error:', error.message)
    return null
  }
  return data
}

// ─────────────────────────────────────────────
// Personal Content
// ─────────────────────────────────────────────

export async function getPersonalContent(): Promise<PersonalContent | null> {
  const { data, error } = await supabaseServer
    .from('personal_content')
    .select('*')
    .limit(1)
    .maybeSingle()

  if (error) {
    console.error('getPersonalContent error:', error.message)
    return null
  }
  return data
}

// ─────────────────────────────────────────────
// Contacts (admin only)
// ─────────────────────────────────────────────

export async function getContacts(status?: string): Promise<Contact[]> {
  let query = supabaseServer
    .from('contacts')
    .select('*')
    .order('created_at', { ascending: false })

  if (status && status !== 'all') {
    query = query.eq('status', status)
  }

  const { data, error } = await query
  if (error) {
    console.error('getContacts error:', error.message)
    return []
  }
  return data ?? []
}

export async function getContactById(id: string): Promise<Contact | null> {
  const { data, error } = await supabaseServer
    .from('contacts')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    console.error('getContactById error:', error.message)
    return null
  }
  return data
}

// ─────────────────────────────────────────────
// Dashboard Stats
// ─────────────────────────────────────────────

export async function getDashboardStats(): Promise<DashboardStats> {
  const [projects, testimonials, skills, contacts] = await Promise.all([
    supabaseServer.from('projects').select('id', { count: 'exact', head: true }),
    supabaseServer.from('testimonials').select('id', { count: 'exact', head: true }),
    supabaseServer.from('skills').select('id', { count: 'exact', head: true }),
    supabaseServer.from('contacts').select('id, is_read, status'),
  ])

  const totalContacts = contacts.data?.length ?? 0
  const unreadContacts = contacts.data?.filter((c) => !c.is_read).length ?? 0
  const newContacts = contacts.data?.filter((c) => c.status === 'new').length ?? 0

  return {
    totalProjects: projects.count ?? 0,
    totalTestimonials: testimonials.count ?? 0,
    totalSkills: skills.count ?? 0,
    totalContacts,
    unreadContacts,
    newContacts,
  }
}

// ─────────────────────────────────────────────
// App settings (key/value)
// ─────────────────────────────────────────────

export async function getSetting(key: string): Promise<string | null> {
  const { data, error } = await supabaseServer
    .from('app_settings')
    .select('value')
    .eq('key', key)
    .maybeSingle()

  if (error) throw new Error(`Failed to load setting "${key}": ${error.message}`)
  return data?.value ?? null
}

export async function getAllSettings(): Promise<Record<string, string>> {
  const { data, error } = await supabaseServer.from('app_settings').select('key, value')
  if (error) throw new Error(`Failed to load settings: ${error.message}`)
  return Object.fromEntries((data ?? []).map((r) => [r.key, r.value]))
}
