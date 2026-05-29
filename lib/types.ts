// ─────────────────────────────────────────────
// Portfolio — Type Definitions
// ─────────────────────────────────────────────

// ── Projects ──────────────────────────────────
export interface ProjectImage {
  url: string
  alt: string
  order: number
}

export interface Project {
  id: string
  title: string
  description: string
  short_description: string
  images: ProjectImage[]
  image_gallery: string[]
  featured: boolean
  order: number
  tech_stack: string[]
  metrics: Record<string, string>
  live_link?: string
  github_link?: string
  created_at: string
  updated_at: string
}

export type ProjectInput = Omit<Project, 'id' | 'created_at' | 'updated_at'>

// ── Testimonials ──────────────────────────────
export interface Testimonial {
  id: string
  client_name: string
  client_title: string
  testimonial_text: string
  avatar_url?: string
  initials: string
  featured: boolean
  order: number
  created_at: string
  updated_at: string
}

export type TestimonialInput = Omit<Testimonial, 'id' | 'initials' | 'created_at' | 'updated_at'>

// ── Skills ────────────────────────────────────
export type IconType = 'image' | 'emoji'

export interface Skill {
  id: string
  name: string
  category: SkillCategory
  icon_url?: string
  icon_type: IconType
  icon_emoji?: string
  order: number
  created_at: string
}

export type SkillCategory = 'Frontend' | 'Backend' | 'Design' | 'Tools' | 'Other'
export type SkillInput = Omit<Skill, 'id' | 'created_at'>

// ── About Content ─────────────────────────────
export interface AboutContent {
  id: string
  section: string // 'main' | 'highlights' | 'values'
  content: string
  updated_at: string
}

// ── Personal Content ──────────────────────────
export interface SocialLinks {
  linkedin?: string
  github?: string
  twitter?: string
  website?: string
}

export type AvailabilityStatus = 'Available' | 'Busy, But Open' | 'Not Available'

export interface PersonalContent {
  id: string
  name: string
  title: string
  email: string
  phone?: string
  availability: boolean
  availability_status: AvailabilityStatus
  location?: string
  social_links: SocialLinks
  updated_at: string
}

export type PersonalContentInput = Omit<PersonalContent, 'id' | 'updated_at'>

// ── Contacts ──────────────────────────────────
export type ContactStatus = 'new' | 'responded' | 'archived'

export interface Contact {
  id: string
  name: string
  email: string
  phone?: string
  subject: string
  message: string
  is_read: boolean
  status: ContactStatus
  created_at: string
  updated_at: string
}

export interface ContactFormInput {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
}

// ── Admin ─────────────────────────────────────
export interface AdminUser {
  id: string
  username: string
  is_active: boolean
  created_at: string
  last_login?: string
}

export interface JWTPayload {
  sub: string       // admin user id
  username: string
  iat?: number
  exp?: number
}

// ── API Responses ─────────────────────────────
export interface ApiSuccess<T = unknown> {
  success: true
  data: T
  message?: string
}

export interface ApiError {
  success: false
  error: string
  status?: number
}

export type ApiResponse<T = unknown> = ApiSuccess<T> | ApiError

// ── Dashboard Stats ───────────────────────────
export interface DashboardStats {
  totalProjects: number
  totalTestimonials: number
  totalSkills: number
  totalContacts: number
  unreadContacts: number
  newContacts: number
}
