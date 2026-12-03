import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { ProductCard } from '@/components/product-card'
import { Reveal } from '@/components/reveal'
import { getBackendCategories, getBackendProducts } from '@/lib/data-backend'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Pipe Cleaning Equipment',
  description: 'KNG-RB-120, KNG-GC, KNN6-35 and KNWZ6-45 inner-wall and outer-wall pipe cleaning machines with full specifications.',
}

export default async function ProductsPage() {
  const [categories, products] = await Promise.all([
    getBackendCategories('en'),
    getBackendProducts('en'),
  ])

  const groups = categories.length > 0
    ? categories
    : Array.from(new Set(products.map((p) => p.category))).map((name, sortOrder) => ({
        slug: name.toLowerCase().replace(/\s+/g, '-'),
        name,
        description: '',
        image: null,
        sortOrder,
      }))

  return (
    <>
      <PageHero crumb="Products" eyebrow="Equipment" title="Pipe cleaning machines for inner and outer walls" text="Every machine ships with a minimum order of one set. Add several systems to the quote basket for a single multi-system request." />
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-16 lg:px-8">
        {groups.map((cat) => {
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
