import type { MetadataRoute } from 'next'
import { getTenantSiteData } from '@/lib/data-backend'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const tenant = await getTenantSiteData('en')
  const domain = process.env.SITE_CONTENT_DOMAIN?.trim() || tenant.domain || 'keni-pipe-cleaning.vercel.app'
  const base = domain.startsWith('http') ? domain.replace(/\/+$/, '') : `https://${domain}`

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/admin/', '/api/', '/thank-you', '/service-expired'],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  }
}
