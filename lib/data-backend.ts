import 'server-only'
import { createClient } from '@supabase/supabase-js'
import { unstable_cache } from 'next/cache'
import { COMPANY, IMG } from '@/lib/site'
import type { Product } from '@/lib/types'

export type { Product }

export type CategoryRecord = {
  slug: string
  name: string
  description: string
  image: string | null
  sortOrder: number
}

export type ArticleRecord = {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  featuredImage: string | null
  seoTitle: string | null
  seoDescription: string | null
  seoKeywords: string[] | null
  publishedAt: string | null
  createdAt: string
  sortOrder: number
}

export type TenantPublicData = {
  id: string
  name: string
  domain: string
  defaultLanguage: string
  supportedLanguages: string[]
  brandColor: string
  logoUrl: string
  faviconUrl: string
  contactEmail: string
  contactPhone: string
  address: string
  legalName: string
  brandName: string
  siteTitle: string
  siteTagline: string
  siteDescription: string
  seoTitle: string
  seoDescription: string
  seoKeywords: string[]
  bannerUrls: string[]
}

function getTenantId(): string {
  return process.env.NEXT_PUBLIC_TENANT_ID?.trim() || ''
}

function createServerDb() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)?.trim()
  if (!url || !key) return null
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
}

export function pickI18nText(
  i18nMap: Record<string, unknown> | null | undefined,
  locale: string,
  defaultLocale = 'en',
  fallback = '',
): string {
  if (i18nMap && typeof i18nMap === 'object') {
    for (const candidate of [locale, defaultLocale, ...Object.keys(i18nMap)]) {
      const val = i18nMap[candidate]
      if (typeof val === 'string' && val.trim()) return val.trim()
    }
  }
  return fallback
}

export function pickI18nArray(
  i18nMap: Record<string, unknown> | null | undefined,
  locale: string,
  defaultLocale = 'en',
  fallback: string[] = [],
): string[] {
  if (i18nMap && typeof i18nMap === 'object') {
    for (const candidate of [locale, defaultLocale, ...Object.keys(i18nMap)]) {
      const val = i18nMap[candidate]
      if (Array.isArray(val) && val.length > 0) {
        return val.map(String).filter(Boolean)
      }
    }
  }
  return fallback
}

export const getTenantSiteData = unstable_cache(
  async (locale = 'en'): Promise<TenantPublicData> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    const defaultDomain = process.env.SITE_CONTENT_DOMAIN?.trim() || 'kenipipecleaning.com'
    const fallback: TenantPublicData = {
      id: tenantId,
      name: 'keni-pipe-cleaning',
      domain: defaultDomain,
      defaultLanguage: 'en',
      supportedLanguages: ['en'],
      brandColor: '#D9320B',
      logoUrl: IMG.logoDark,
      faviconUrl: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/keni-pipe-cleaning/brand/keni-favicon-64.png',
      contactEmail: COMPANY.email,
      contactPhone: `${COMPANY.mobiles[0]} / ${COMPANY.mobiles[1]}`,
      address: COMPANY.address,
      legalName: COMPANY.legal,
      brandName: COMPANY.brand,
      siteTitle: 'KNG Precision Pipe Cleaning | Ningbo Keni Pipe Cleaning Technology Co., Ltd.',
      siteTagline: 'Precision metal pipe inner-wall and outer-wall cleaning equipment since 2014',
      siteDescription:
        'Ningbo Keni Pipe Cleaning Technology Co., Ltd. (KNG) engineers and manufactures precision metal pipe inner-wall and outer-wall cleaning equipment.',
      seoTitle: 'KNG Precision Pipe Cleaning Equipment Manufacturer',
      seoDescription:
        'Industrial metal pipe inner-wall and outer-wall cleaning equipment covering φ6–φ120 mm bores, straight tubes to 60 m and coiled pipes to 800 m.',
      seoKeywords: [
        'pipe inner wall cleaning machine',
        'stainless steel tube outer wall cleaner',
        'sponge ball pipe pigging system',
        'reciprocating brush tube cleaner',
      ],
      bannerUrls: [IMG.banner1, IMG.banner2, IMG.banner3],
    }

    if (!tenantId || !db) return fallback

    const { data, error } = await db
      .from('tenants')
      .select(
        'id,name,domain,default_language,supported_languages,brand_color,logo_url,favicon_url,public_contact_email,contact_email,contact_phone,contact_address_i18n,site_title_i18n,site_tagline_i18n,site_description_i18n,seo_title_i18n,seo_description_i18n,seo_keywords_i18n,extra_settings',
      )
      .eq('id', tenantId)
      .maybeSingle()

    if (error || !data) return fallback
    const defLang = String(data.default_language || 'en')
    const extra = (data.extra_settings && typeof data.extra_settings === 'object' ? data.extra_settings : {}) as Record<
      string,
      unknown
    >
    const legalI18n = (extra.legal_name_i18n && typeof extra.legal_name_i18n === 'object' ? extra.legal_name_i18n : null) as Record<
      string,
      unknown
    > | null

    return {
      id: String(data.id),
      name: String(data.name || 'keni-pipe-cleaning'),
      domain: String(data.domain || defaultDomain),
      defaultLanguage: defLang,
      supportedLanguages: Array.isArray(data.supported_languages) ? data.supported_languages.map(String) : ['en'],
      brandColor: String(data.brand_color || '#D9320B'),
      logoUrl: typeof data.logo_url === 'string' && data.logo_url.trim() ? data.logo_url.trim() : fallback.logoUrl,
      faviconUrl: typeof data.favicon_url === 'string' && data.favicon_url.trim() ? data.favicon_url.trim() : fallback.faviconUrl,
      contactEmail: String(data.public_contact_email || data.contact_email || fallback.contactEmail),
      contactPhone: String(data.contact_phone || fallback.contactPhone),
      address: pickI18nText(data.contact_address_i18n as Record<string, unknown>, locale, defLang, fallback.address),
      legalName: pickI18nText(legalI18n, locale, defLang, fallback.legalName),
      brandName: typeof extra.brand_name === 'string' && extra.brand_name.trim() ? extra.brand_name.trim() : fallback.brandName,
      siteTitle: pickI18nText(data.site_title_i18n as Record<string, unknown>, locale, defLang, fallback.siteTitle),
      siteTagline: pickI18nText(data.site_tagline_i18n as Record<string, unknown>, locale, defLang, fallback.siteTagline),
      siteDescription: pickI18nText(data.site_description_i18n as Record<string, unknown>, locale, defLang, fallback.siteDescription),
      seoTitle: pickI18nText(data.seo_title_i18n as Record<string, unknown>, locale, defLang, fallback.seoTitle),
      seoDescription: pickI18nText(data.seo_description_i18n as Record<string, unknown>, locale, defLang, fallback.seoDescription),
      seoKeywords: pickI18nArray(data.seo_keywords_i18n as Record<string, unknown>, locale, defLang, fallback.seoKeywords),
      bannerUrls:
        Array.isArray(extra.banner_image_urls) && extra.banner_image_urls.length > 0
          ? extra.banner_image_urls.map(String)
          : fallback.bannerUrls,
    }
  },
  ['keni-tenant-v1'],
  { revalidate: 60, tags: ['site-content', 'products', 'categories'] },
)

export const getBackendCategories = unstable_cache(
  async (locale = 'en'): Promise<CategoryRecord[]> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    if (!tenantId || !db) return []

    const { data, error } = await db
      .from('product_categories')
      .select('slug,name,name_en,name_i18n,description,description_en,description_i18n,extra_data,sort_order')
      .eq('tenant_id', tenantId)
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true })

    if (error || !data) return []

    return data.map((row) => {
      const extra = (row.extra_data && typeof row.extra_data === 'object' ? row.extra_data : {}) as Record<string, unknown>
      return {
        slug: String(row.slug),
        name: pickI18nText(row.name_i18n as Record<string, unknown>, locale, 'en', String(row.name_en || row.name)),
        description: pickI18nText(
          row.description_i18n as Record<string, unknown>,
          locale,
          'en',
          String(row.description_en || row.description || ''),
        ),
        image: typeof extra.image_url === 'string' && extra.image_url ? extra.image_url : null,
        sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 0,
      }
    })
  },
  ['keni-categories-v1'],
  { revalidate: 60, tags: ['categories'] },
)

export const getBackendProducts = unstable_cache(
  async (locale = 'en'): Promise<Product[]> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    if (!tenantId || !db) return []

    const { data, error } = await db
      .from('products')
      .select(
        'slug,model,category,category_slug,name,name_en,name_i18n,description,description_en,description_i18n,overview,overview_en,overview_i18n,features,features_i18n,applications,applications_i18n,advantages,advantages_i18n,specs,image_url,extra_data,sort_order',
      )
      .eq('tenant_id', tenantId)
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true })

    if (error || !data) return []

    return data.map((row) => {
      const slug = String(row.slug)
      const extra = (row.extra_data && typeof row.extra_data === 'object' ? row.extra_data : {}) as Record<string, unknown>
      const specsI18n = (extra.specs_i18n && typeof extra.specs_i18n === 'object' ? extra.specs_i18n : null) as Record<
        string,
        Record<string, unknown>
      > | null
      const specsRaw =
        (specsI18n?.[locale] && typeof specsI18n[locale] === 'object' ? specsI18n[locale] : null) ||
        (row.specs && typeof row.specs === 'object' ? (row.specs as Record<string, unknown>) : {})
      const specs: [string, string][] = Object.entries(specsRaw).map(([k, v]) => [String(k), String(v ?? '')])
      const boreRaw = Array.isArray(extra.bore) && extra.bore.length === 2 ? extra.bore : [6, 120]
      const bore: [number, number] = [Number(boreRaw[0]) || 6, Number(boreRaw[1]) || 120]
      const mode: 'inner' | 'outer' = extra.mode === 'outer' || String(row.category_slug || '').includes('outer') ? 'outer' : 'inner'
      const overviewRaw = pickI18nText(
        row.overview_i18n as Record<string, unknown>,
        locale,
        'en',
        String(row.overview_en || row.overview || ''),
      )
      const summaryPlain = overviewRaw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
      const shortDesc = pickI18nText(
        row.description_i18n as Record<string, unknown>,
        locale,
        'en',
        String(row.description_en || row.description || ''),
      )
      const seoTitleMap = (extra.seo_title_i18n && typeof extra.seo_title_i18n === 'object' ? extra.seo_title_i18n : null) as Record<
        string,
        unknown
      > | null
      const seoDescMap = (extra.seo_description_i18n && typeof extra.seo_description_i18n === 'object' ? extra.seo_description_i18n : null) as Record<
        string,
        unknown
      > | null
      const tagsI18n = (extra.tags_i18n && typeof extra.tags_i18n === 'object' ? extra.tags_i18n : null) as Record<
        string,
        unknown
      > | null
      const variantsI18n = (extra.variants_i18n && typeof extra.variants_i18n === 'object' ? extra.variants_i18n : null) as Record<
        string,
        Array<{ code?: string; note?: string }>
      > | null
      const resolvedVariants =
        (Array.isArray(variantsI18n?.[locale]) ? variantsI18n[locale] : null) ||
        (Array.isArray(extra.variants) ? (extra.variants as Array<{ code?: string; note?: string }>) : null)
      const categoryLabel =
        locale === 'zh'
          ? mode === 'outer'
            ? '钢管外壁清洗设备'
            : '钢管内壁清洗设备'
          : String(row.category || 'Steel Pipe Inner-Wall Cleaning Equipment')

      return {
        slug,
        code: String(row.model || slug.toUpperCase()),
        name: pickI18nText(row.name_i18n as Record<string, unknown>, locale, 'en', String(row.name_en || row.name)),
        short: shortDesc,
        category: categoryLabel,
        categorySlug: String(row.category_slug || (mode === 'outer' ? 'outer-wall-cleaning' : 'inner-wall-cleaning')),
        image: typeof row.image_url === 'string' && row.image_url.trim() ? row.image_url.trim() : '',
        tags: pickI18nArray(tagsI18n, locale, 'en', Array.isArray(extra.tags) ? extra.tags.map(String) : []),
        summary: summaryPlain || shortDesc,
        features: pickI18nArray(
          row.features_i18n as Record<string, unknown>,
          locale,
          'en',
          Array.isArray(row.features) ? row.features.map(String) : [],
        ),
        specs,
        applications: pickI18nArray(
          row.applications_i18n as Record<string, unknown>,
          locale,
          'en',
          Array.isArray(row.applications) ? row.applications.map(String) : [],
        ),
        advantages: pickI18nArray(
          row.advantages_i18n as Record<string, unknown>,
          locale,
          'en',
          Array.isArray(row.advantages) ? row.advantages.map(String) : [],
        ),
        patents: Array.isArray(extra.patents) ? extra.patents.map(String) : undefined,
        variants: resolvedVariants
          ? resolvedVariants.map((v) => ({
              code: String(v.code || ''),
              note: String(v.note || ''),
            }))
          : undefined,
        bore,
        mode,
        coil: Boolean(extra.coil),
        seoTitle: pickI18nText(seoTitleMap, locale, 'en', '') || null,
        seoDescription: pickI18nText(seoDescMap, locale, 'en', '') || null,
      }
    })
  },
  ['keni-products-v1'],
  { revalidate: 60, tags: ['products'] },
)

export async function getBackendProductBySlug(slug: string, locale = 'en'): Promise<Product | null> {
  const products = await getBackendProducts(locale)
  return products.find((p) => p.slug === slug) ?? null
}

export const getPublishedArticles = unstable_cache(
  async (locale = 'en'): Promise<ArticleRecord[]> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    if (!tenantId || !db) return []

    const { data, error } = await db
      .from('articles')
      .select(
        'id,slug,title,title_en,title_i18n,excerpt,excerpt_en,excerpt_i18n,content,content_en,content_i18n,featured_image,seo_title,seo_description,seo_keywords,published_at,created_at,sort_order',
      )
      .eq('tenant_id', tenantId)
      .eq('is_published', true)
      .is('archived_at', null)
      .order('sort_order', { ascending: true })
      .order('published_at', { ascending: false, nullsFirst: false })
      .order('id', { ascending: true })

    if (error || !data) return []

    return data.map((row) => ({
      id: String(row.id),
      slug: String(row.slug),
      title: pickI18nText(row.title_i18n as Record<string, unknown>, locale, 'en', String(row.title_en || row.title)),
      excerpt: pickI18nText(
        row.excerpt_i18n as Record<string, unknown>,
        locale,
        'en',
        String(row.excerpt_en || row.excerpt || ''),
      ),
      content: pickI18nText(
        row.content_i18n as Record<string, unknown>,
        locale,
        'en',
        String(row.content_en || row.content || ''),
      ),
      featuredImage: typeof row.featured_image === 'string' && row.featured_image ? row.featured_image : null,
      seoTitle: typeof row.seo_title === 'string' && row.seo_title ? row.seo_title : null,
      seoDescription: typeof row.seo_description === 'string' && row.seo_description ? row.seo_description : null,
      seoKeywords: Array.isArray(row.seo_keywords) ? row.seo_keywords.map(String) : null,
      publishedAt: row.published_at ? String(row.published_at) : null,
      createdAt: String(row.created_at),
      sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 0,
    }))
  },
  ['keni-articles-v1'],
  { revalidate: 60, tags: ['articles'] },
)

export async function getArticleBySlug(slug: string, locale = 'en'): Promise<ArticleRecord | null> {
  const articles = await getPublishedArticles(locale)
  return articles.find((a) => a.slug === slug) ?? null
}
