import type { MetadataRoute } from 'next'
import { getBackendProducts, getPublishedArticles, getTenantSiteData } from '@/lib/data-backend'

export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [tenant, products, articles] = await Promise.all([
    getTenantSiteData('en'),
    getBackendProducts('en'),
    getPublishedArticles('en'),
  ])
  const domain = process.env.SITE_CONTENT_DOMAIN?.trim() || tenant.domain || 'keni-pipe-cleaning.vercel.app'
  const base = domain.startsWith('http') ? domain.replace(/\/+$/, '') : `https://${domain}`
  const now = new Date()

  const staticPaths = [
    '/',
    '/products',
    '/solutions',
    '/capabilities',
    '/certifications',
    '/services',
    '/about',
    '/faq',
    '/news',
    '/contact',
    '/privacy-policy',
  ]

  return [
    ...staticPaths.map((p) => ({
      url: `${base}${p}`,
      lastModified: now,
      changeFrequency: (p === '/' || p === '/products' || p === '/news' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
      priority: p === '/' ? 1.0 : p === '/products' ? 0.9 : 0.8,
    })),
    ...products.map((p) => ({
      url: `${base}/products/${p.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    ...articles.map((a) => ({
      url: `${base}/news/${a.slug}`,
      lastModified: a.publishedAt ? new Date(a.publishedAt) : now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
