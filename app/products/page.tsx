import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { ProductCard } from '@/components/product-card'
import { Reveal } from '@/components/reveal'
import { PRODUCTS } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Pipe Cleaning Equipment',
  description: 'KNG-RB-120, KNG-GC, KNN6-35 and KNWZ6-45 inner-wall and outer-wall pipe cleaning machines with full specifications.',
}

const GROUPS = ['Steel Pipe Inner-Wall Cleaning Equipment', 'Steel Pipe Outer-Wall Cleaning Equipment'] as const

export default function ProductsPage() {
  return (
    <>
      <PageHero crumb="Products" eyebrow="Equipment" title="Pipe cleaning machines for inner and outer walls" text="Every machine ships with a minimum order of one set. Add several systems to the quote basket for a single multi-system request." />
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-16 lg:px-8">
        {GROUPS.map((g) => (
          <section key={g} aria-labelledby={g.replace(/\s/g, '-')}>
            <h2 id={g.replace(/\s/g, '-')} className="mb-6 border-l-4 border-primary pl-4 font-display text-2xl font-extrabold text-navy">
              {g}
            </h2>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {PRODUCTS.filter((p) => p.category === g).map((p, i) => (
                <Reveal key={p.slug} delay={i * 80}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
