import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://iamfaraz.dev'

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/dashboard', '/api/', '/setup', '/login'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
