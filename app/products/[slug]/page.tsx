import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { Check } from 'lucide-react'
import { getBackendProductBySlug, getBackendProducts, getTenantSiteData } from '@/lib/data-backend'
import { buildB2BProductSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { clampSeoText } from '@/lib/seo-host-guard'
import { adapterConfig, loadEntryRedirect } from '@/lib/site-content/site-content'
import { buildLocaleAlternates } from '@/lib/i18n'
import { PageHero } from '@/components/page-hero'
import { AddToQuote, ProductCard } from '@/components/product-card'

export const revalidate = 60
export const dynamicParams = true

export async function generateStaticParams() {
  const products = await getBackendProducts('en')
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = await getBackendProductBySlug(slug, 'en')
  if (!p) return {}
  const titleText = clampSeoText(p.seoTitle || `${p.code} ${p.name}`, 65)
  const descText = clampSeoText(p.seoDescription || p.short, 155)
  return {
    title: { absolute: titleText },
    description: descText,
    alternates: buildLocaleAlternates(`/products/${p.slug}`, 'en'),
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = await getBackendProductBySlug(slug, 'en')
  if (!p) {
    let target: string | null = null
    try {
      target = await loadEntryRedirect(adapterConfig(), 'product', slug)
    } catch {
      target = null
    }
    if (target && target !== slug) redirect(`/products/${target}`)
    notFound()
  }
  const [allProducts, tenant] = await Promise.all([
    getBackendProducts('en'),
    getTenantSiteData('en'),
  ])
  const related = allProducts.filter((x) => x.slug !== p.slug).slice(0, 3)
  const host = process.env.SITE_CONTENT_DOMAIN?.trim() || tenant.domain || 'kenipipecleaning.com'
  const baseUrl = host.startsWith('http') ? host.replace(/\/+$/, '') : `https://${host}`

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'Products', url: `${baseUrl}/products` },
    { name: p.code, url: `${baseUrl}/products/${p.slug}` },
  ])
  const productSchema = buildB2BProductSchema({
    name: `${p.code} ${p.name}`,
    sku: p.code,
    url: `${baseUrl}/products/${p.slug}`,
    image: p.image,
    brandName: tenant.brandName,
    manufacturerName: tenant.legalName,
    description: p.short,
    category: p.category,
    additionalProperty: p.specs.map(([name, value]) => ({ name, value })),
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(productSchema) }} />
      <PageHero crumb={p.code} eyebrow={p.category} title={`${p.code} ${p.name}`} text={p.short} />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col gap-4">
          <div className="overflow-hidden rounded-xl border border-border bg-white">
            <img src={p.image} alt={`${p.code} ${p.name}`} width={1200} height={900} loading="eager" fetchPriority="high" className="aspect-[4/3] w-full object-cover" />
          </div>
          <p className="text-xs text-muted-foreground">Representative image. Configuration is confirmed against your tube specification.</p>
          <ul className="flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li key={t} className="rounded border border-border bg-white px-3 py-1.5 text-sm font-semibold text-navy">
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-6">
          <p className="text-pretty leading-relaxed text-foreground">{p.summary}</p>
          <ul className="flex flex-col gap-2">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
          {p.variants && (
            <div className="rounded-lg border border-border p-4">
              <h2 className="mb-2 font-display text-base font-bold text-navy">Variants</h2>
              <ul className="text-sm text-muted-foreground">
                {p.variants.map((v) => (
                  <li key={v.code}>
                    <span className="font-bold text-navy">{v.code}</span> · {v.note}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            <AddToQuote product={p} className="px-6" />
            <Link href="/contact" className="inline-flex h-11 items-center rounded-md border border-border px-6 text-sm font-semibold text-navy transition-colors hover:border-primary hover:text-primary">
              Request a sample trial
            </Link>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 pb-16 lg:px-8">
        <h2 className="mb-5 font-display text-2xl font-extrabold text-navy">Technical specifications</h2>
        <div className="overflow-hidden rounded-xl border border-border bg-white">
          <table className="w-full text-sm">
            <caption className="sr-only">{p.code} specifications</caption>
            <tbody>
              {p.specs.map(([k, v]) => (
                <tr key={k} className="border-b border-border last:border-0">
                  <th scope="row" className="w-2/5 bg-white p-4 text-left font-semibold text-navy">
                    {k}
                  </th>
                  <td className="p-4 text-muted-foreground">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border p-5">
            <h3 className="mb-3 font-display text-lg font-extrabold text-navy">Typical applications</h3>
            <ul className="flex flex-wrap gap-2">
              {p.applications.map((a) => (
                <li key={a} className="rounded border border-border px-2.5 py-1 text-sm text-navy">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          {p.patents && (
            <div className="rounded-xl border border-border p-5">
              <h3 className="mb-3 font-display text-lg font-extrabold text-navy">Patent references</h3>
              <ul className="text-sm text-muted-foreground">
                {p.patents.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              <Link href="/certifications" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
                View compliance and patent cards
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <h2 className="mb-6 font-display text-2xl font-extrabold text-navy">Other KNG machines</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <ProductCard key={r.slug} product={r} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
