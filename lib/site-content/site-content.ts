import 'server-only'
import { cache } from 'react'
import { cookies, draftMode } from 'next/headers'
import { loadSiteSnapshot, loadEntryRedirect, type AdapterConfig } from './transport'
import { PREVIEW_COOKIE } from './preview-protection'
import { clampSeoText } from '@/lib/seo-host-guard'

export { PREVIEW_COOKIE, loadEntryRedirect }

export function adapterConfig(): AdapterConfig {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com'
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  const domain = process.env.SITE_CONTENT_DOMAIN?.trim()
  const integrationKey = process.env.SITE_CONTENT_INTEGRATION_KEY?.trim()
  if (!tenantId || !domain || !integrationKey) throw new Error('Site content adapter is not configured')
  return { adminUrl, tenantId, domain, integrationKey }
}

async function getPreviewSession(): Promise<string | null> {
  const { isEnabled } = await draftMode()
  if (!isEnabled) return null
  return (await cookies()).get(PREVIEW_COOKIE)?.value ?? null
}

export const getSiteContent = cache(async (locale: string) => {
  const session = await getPreviewSession()
  try {
    return await loadSiteSnapshot(adapterConfig(), locale, session)
  } catch (error) {
    if (session) throw error
    return null
  }
})

export async function siteContentMetadata(path: string, locale: string) {
  const snapshot = await getSiteContent(locale)
  const page = snapshot?.pages.find((p) => p.path === path)
  const seo = page?.modules.find((m) => m.type === 'seo')?.values
  const preview = Boolean(await getPreviewSession())
  const rawTitle = typeof seo?.title === 'string' && seo.title ? seo.title : ''
  const rawDesc = typeof seo?.description === 'string' && seo.description ? seo.description : ''
  return {
    ...(rawTitle ? { title: { absolute: clampSeoText(rawTitle, 65) } } : {}),
    ...(rawDesc ? { description: clampSeoText(rawDesc, 155) } : {}),
    alternates: { canonical: path },
    ...(preview ? { robots: { index: false, follow: false } } : {}),
  }
}
