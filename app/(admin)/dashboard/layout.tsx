import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { verifyToken, COOKIE_NAME } from '@/lib/jwt'
import AdminLayout from '@/components/admin/AdminLayout'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // cookies() is async in Next.js 15+ and must be awaited
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value

  if (!token) {
    redirect('/login')
  }

  try {
    verifyToken(token!)
  } catch {
    redirect('/login')
  }

  return <AdminLayout>{children}</AdminLayout>
}
