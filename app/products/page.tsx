import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/page-hero'
import { ProductCard } from '@/components/product-card'
import { Reveal } from '@/components/reveal'
import { getBackendCategories, getBackendProducts } from '@/lib/data-backend'
import { buildLocaleAlternates } from '@/lib/i18n'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Pipe Cleaning Equipment',
  description: 'KNG-RB-120, KNG-GC, KNN6-35 and KNWZ6-45 inner-wall and outer-wall pipe cleaning machines with full specifications.',
  alternates: buildLocaleAlternates('/products', 'en'),
}

const CATEGORY_ALIASES: Record<string, string> = {
  'steel-pipe-inner-wall-cleaning-equipment': 'inner-wall-cleaning',
  'steel-pipe-outer-wall-cleaning-equipment': 'outer-wall-cleaning',
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string }>
}) {
  const sp = (await searchParams) ?? {}
  const activeParam = sp.category?.trim() || ''
  const resolvedSlug = CATEGORY_ALIASES[activeParam] || activeParam
  const [categories, products] = await Promise.all([
    getBackendCategories('en'),
    getBackendProducts('en'),
  ])

  const allGroups = categories.length > 0
    ? categories
    : Array.from(new Set(products.map((p) => p.category))).map((name, sortOrder) => ({
        slug: name.toLowerCase().replace(/\s+/g, '-'),
        name,
        description: '',
        image: null,
        sortOrder,
      }))

  const groups = resolvedSlug
    ? allGroups.filter(
        (cat) =>
          cat.slug === resolvedSlug ||
          cat.slug === activeParam ||
          cat.name.toLowerCase().replace(/\s+/g, '-') === activeParam,
      )
    : allGroups

  const displayGroups = groups.length > 0 ? groups : allGroups

  return (
    <>
      <PageHero crumb="Products" eyebrow="Equipment" title="Pipe cleaning machines for inner and outer walls" text="Every machine ships with a minimum order of one set. Add several systems to the quote basket for a single multi-system request." />
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-12 lg:px-8 lg:py-16">
        <nav aria-label="Equipment categories" className="flex flex-wrap gap-2">
          <Link
            href="/products"
            className={`rounded-md border px-4 py-2 text-sm font-semibold transition-colors ${!resolvedSlug ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-white text-navy hover:border-primary'}`}
          >
            All Equipment
          </Link>
          <Link
            href="/products?category=steel-pipe-inner-wall-cleaning-equipment"
            className={`rounded-md border px-4 py-2 text-sm font-semibold transition-colors ${resolvedSlug === 'inner-wall-cleaning' ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-white text-navy hover:border-primary'}`}
          >
            Inner-Wall Cleaning
          </Link>
          <Link
            href="/products?category=steel-pipe-outer-wall-cleaning-equipment"
            className={`rounded-md border px-4 py-2 text-sm font-semibold transition-colors ${resolvedSlug === 'outer-wall-cleaning' ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-white text-navy hover:border-primary'}`}
          >
            Outer-Wall Cleaning
          </Link>
        </nav>
        {displayGroups.map((cat) => {
          const items = products.filter((p) => p.categorySlug === cat.slug || p.category === cat.name)
          return (
            <section key={cat.slug} aria-labelledby={cat.slug}>
              <div className="mb-6 border-l-4 border-primary pl-4">
                <h2 id={cat.slug} className="font-display text-2xl font-extrabold text-navy">
                  {cat.name}
                </h2>
                {cat.description && <p className="mt-1 text-sm text-muted-foreground">{cat.description}</p>}
              </div>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {items.map((p, i) => (
                  <Reveal key={p.slug} delay={i * 80}>
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </>
  )
}
