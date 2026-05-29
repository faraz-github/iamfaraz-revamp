import type { Metadata } from 'next'
import Navigation from '@/components/public/Navigation'
import Footer from '@/components/public/Footer'

// Force every public page to fetch fresh data on every request — no caching at all
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: {
    default: 'Faraz Ahmad — Full-Stack Developer & Designer',
    template: '%s | Faraz Ahmad',
  },
}

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      <main style={{ minHeight: '100vh' }}>{children}</main>
      <Footer />
    </>
  )
}
