import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error('Missing Supabase server environment variables. Check NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local')
}

// Server-side Supabase client (uses service role key — BYPASSES RLS)
// ONLY use in API routes and server components. NEVER expose to the browser.
export const supabaseServer = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
  global: {
    // Always fetch fresh from the DB — never let Next cache these reads.
    // Public pages are force-dynamic; this keeps the data layer consistent.
    fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }),
  },
})

export default supabaseServer
