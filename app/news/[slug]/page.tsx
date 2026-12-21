import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getArticleBySlug, getTenantSiteData } from '@/lib/data-backend'
import { buildArticleSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { clampSeoText } from '@/lib/seo-host-guard'
import { adapterConfig, loadEntryRedirect } from '@/lib/site-content/site-content'
import { buildLocaleAlternates } from '@/lib/i18n'

type Props = { params: Promise<{ slug: string }> }

export const dynamic = 'force-dynamic'
export const dynamicParams = true

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug, 'en')
  if (!article) return { title: 'Article Not Found' }
  return {
    title: { absolute: clampSeoText(article.seoTitle || article.title, 65) },
    description: clampSeoText(article.seoDescription || article.excerpt || article.title, 155),
    alternates: buildLocaleAlternates(`/news/${article.slug}`, 'en'),
    ...(article.seoKeywords?.length ? { keywords: article.seoKeywords } : {}),
  }
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params
  let article = await getArticleBySlug(slug, 'en')
  if (!article) {
    let target: string | null = null
    try {
      target = await loadEntryRedirect(adapterConfig(), 'article', slug)
    } catch {
      target = null
    }
    if (target && target !== slug) redirect(`/news/${target}`)
    notFound()
  }

  const tenant = await getTenantSiteData('en')
  const host = process.env.SITE_CONTENT_DOMAIN?.trim() || tenant.domain || 'kenipipecleaning.com'
  const baseUrl = host.startsWith('http') ? host.replace(/\/+$/, '') : `https://${host}`

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'News', url: `${baseUrl}/news` },
    { name: article.title, url: `${baseUrl}/news/${article.slug}` },
  ])

  const articleSchema = buildArticleSchema({
    headline: article.title,
    description: article.seoDescription || article.excerpt || article.title,
    url: `${baseUrl}/news/${article.slug}`,
    image: article.featuredImage || undefined,
    datePublished: article.publishedAt || article.createdAt,
    dateModified: article.publishedAt || article.createdAt,
    authorName: tenant.legalName,
    publisherName: tenant.brandName,
    publisherLogo: tenant.logoUrl,
  })

  const looksHtml = /<(?:p|h2|h3|h4|ul|ol|li|table|blockquote|br)\b/i.test(article.content)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }} />
      <article className="bg-white py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link href="/news" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All News & Technical Briefings
          </Link>
          <p className="mt-6 text-xs font-bold uppercase tracking-widest text-primary">
            {article.publishedAt ? article.publishedAt.slice(0, 10) : 'Update'}
          </p>
          <h1 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-navy md:text-4xl">
            {article.title}
          </h1>
          {article.excerpt && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{article.excerpt}</p>}
          {article.featuredImage && (
            <div className="mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-border bg-white">
              <img
                src={article.featuredImage}
                alt={article.title}
                loading="lazy"
                width={1200}
                height={675}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          {looksHtml ? (
            <div
              className="prose prose-neutral mt-8 max-w-none text-foreground [&_a]:text-primary [&_a]:underline [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-extrabold [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_p]:mt-4 [&_p]:leading-relaxed [&_p]:text-muted-foreground"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          ) : (
            <div className="mt-8 space-y-4">
              {article.content.split(/\n{2,}/).map((para, idx) => (
                <p key={idx} className="leading-relaxed text-muted-foreground">
                  {para}
                </p>
              ))}
            </div>
          )}
        </div>
      </article>
    </>
  )
}
