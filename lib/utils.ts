// ─────────────────────────────────────────────
// Portfolio — Utility Functions
// ─────────────────────────────────────────────

/**
 * Generate initials from a full name.
 * "Faraz Ahmad" → "FA" | "John" → "J"
 */
export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

/**
 * Format a date string or Date object to a human-readable string.
 * "2024-01-15T10:30:00Z" → "Jan 15, 2024"
 */
export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date))
}

/**
 * Format a date to relative time.
 * "2 hours ago" | "3 days ago" | "Jan 15"
 */
export function formatRelativeDate(date: string | Date): string {
  const now = new Date()
  const then = new Date(date)
  const diffMs = now.getTime() - then.getTime()
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffSecs < 60) return 'just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return formatDate(date)
}

/**
 * Truncate a string to a max length, appending "…" if truncated.
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength).trimEnd() + '…'
}

/**
 * Convert a string to a URL-friendly slug.
 * "My Project Name" → "my-project-name"
 */
export function toSlug(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

/**
 * Validate email format with a simple regex.
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

/**
 * Get the public Supabase Storage URL for a given path and bucket.
 */
export function getStorageUrl(bucket: string, path: string): string {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL
  return `${base}/storage/v1/object/public/${bucket}/${path}`
}

/**
 * Extract the filename from a Supabase Storage path.
 * "project-images/abc123.jpg" → "abc123.jpg"
 */
export function getFilenameFromPath(path: string): string {
  return path.split('/').pop() ?? path
}

/**
 * Generate a random filename with the original extension.
 * Used for storage uploads to avoid conflicts.
 */
export function generateFilename(originalName: string): string {
  const ext = originalName.split('.').pop() ?? 'jpg'
  const random = Math.random().toString(36).substring(2, 10)
  const timestamp = Date.now()
  return `${timestamp}-${random}.${ext}`
}

/**
 * Return a new object containing only the whitelisted keys that are actually
 * present on the source. Used to sanitise untrusted request bodies before a DB
 * write so callers can't set columns the server controls (id, timestamps, etc.).
 */
export function pick<T extends Record<string, unknown>>(
  source: T,
  keys: readonly string[],
): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      out[key] = source[key]
    }
  }
  return out
}

/**
 * Group an array of items by a key.
 * groupBy(skills, 'category') → { Frontend: [...], Backend: [...] }
 */
export function groupBy<T>(items: T[], key: keyof T): Record<string, T[]> {
  return items.reduce(
    (groups, item) => {
      const groupKey = String(item[key])
      if (!groups[groupKey]) groups[groupKey] = []
      groups[groupKey].push(item)
      return groups
    },
    {} as Record<string, T[]>,
  )
}

/**
 * Simple in-memory rate limiter for the contact form API.
 *
 * IMPORTANT — deployment caveat (see CODEBASE_AUDIT #4):
 * The state lives in a module-level Map, so it only works as intended on a
 * single, long-lived Node process. On serverless / multi-instance hosts
 * (e.g. Vercel) each instance has its own memory and instances are recycled,
 * so the counter resets constantly and the limit is effectively ineffective.
 * If you deploy to serverless, replace this with a shared store
 * (e.g. Upstash Redis or a DB-backed counter).
 */
const rateLimitMap = new Map<string, { count: number; resetTime: number }>()

export function checkRateLimit(
  ip: string,
  maxRequests = 3,
  windowMs = 3_600_000, // 1 hour
): boolean {
  const now = Date.now()
  const record = rateLimitMap.get(ip)

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs })
    return true
  }

  if (record.count >= maxRequests) return false

  record.count++
  return true
}
