import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { getTenantSiteData } from '@/lib/data-backend'
import { buildHostRobotsRules, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const [reqHeaders, tenant] = await Promise.all([headers(), getTenantSiteData('en')])
  const requestHost = reqHeaders.get('x-forwarded-host') || reqHeaders.get('host')
  const canonicalHost = resolveCanonicalFormalHost(process.env.SITE_CONTENT_DOMAIN?.trim() || tenant.domain || 'kenipipecleaning.com')

  return buildHostRobotsRules({
    requestHost,
    canonicalHost,
  })
}
