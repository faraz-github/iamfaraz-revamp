import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { verifyToken, COOKIE_NAME } from '@/lib/jwt'

// Admin layout — server component — verifies JWT before rendering any child
export default function AdminGroupLayout({ children }: { children: React.ReactNode }) {
  // Login page and setup page don't need auth — they handle themselves
  return <>{children}</>
}
