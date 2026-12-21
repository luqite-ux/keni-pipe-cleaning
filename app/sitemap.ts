import type { MetadataRoute } from 'next'
import { getBackendProducts, getPublishedArticles, getTenantSiteData } from '@/lib/data-backend'
import { localizePath } from '@/lib/i18n'

export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [tenant, products, articles] = await Promise.all([
    getTenantSiteData('en'),
    getBackendProducts('en'),
    getPublishedArticles('en'),
  ])
  const domain = process.env.SITE_CONTENT_DOMAIN?.trim() || tenant.domain || 'kenipipecleaning.com'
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

  const buildEntry = (
    basePath: string,
    locale: 'en' | 'zh',
    changeFrequency: 'weekly' | 'monthly',
    priority: number,
    lastModified: Date = now,
  ) => {
    const enUrl = `${base}${localizePath(basePath, 'en')}`
    const zhUrl = `${base}${localizePath(basePath, 'zh')}`
    return {
      url: locale === 'zh' ? zhUrl : enUrl,
      lastModified,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          en: enUrl,
          'zh-CN': zhUrl,
        },
      },
    }
  }

  return [
    ...staticPaths.flatMap((p) => {
      const freq = p === '/' || p === '/products' || p === '/news' ? 'weekly' : 'monthly'
      const prio = p === '/' ? 1.0 : p === '/products' ? 0.9 : 0.8
      return [buildEntry(p, 'en', freq, prio), buildEntry(p, 'zh', freq, prio)]
    }),
    ...products.flatMap((p) => [
      buildEntry(`/products/${p.slug}`, 'en', 'weekly', 0.9),
      buildEntry(`/products/${p.slug}`, 'zh', 'weekly', 0.9),
    ]),
    ...articles.flatMap((a) => {
      const mod = a.publishedAt ? new Date(a.publishedAt) : now
      return [
        buildEntry(`/news/${a.slug}`, 'en', 'monthly', 0.7, mod),
        buildEntry(`/news/${a.slug}`, 'zh', 'monthly', 0.7, mod),
      ]
    }),
  ]
}
