import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import ThemeRegistry from './ThemeRegistry'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'Faraz Ahmad — Full-Stack Developer & Designer', template: '%s | Faraz Ahmad' },
  description: 'I design it. I build it. I ship it. Full-stack developer specialising in Next.js, React, and modern web products.',
  keywords: ['developer', 'designer', 'next.js', 'react', 'full-stack', 'portfolio'],
  authors: [{ name: 'Faraz Ahmad', url: 'https://iamfaraz.dev' }],
  creator: 'Faraz Ahmad',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://iamfaraz.dev'),
  openGraph: {
    type: 'website', locale: 'en_US', url: 'https://iamfaraz.dev',
    siteName: 'Faraz Ahmad',
    title: 'Faraz Ahmad — Full-Stack Developer & Designer',
    description: 'I design it. I build it. I ship it.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Faraz Ahmad — Full-Stack Developer & Designer',
    description: 'I design it. I build it. I ship it.',
    images: ['/og-image.png'], creator: '@iamfaraz',
  },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  )
}
