import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/page-hero'
import { ProductCard } from '@/components/product-card'
import { Reveal } from '@/components/reveal'
import { getBackendCategories, getBackendProducts } from '@/lib/data-backend'
import { buildLocaleAlternates } from '@/lib/i18n'

export const revalidate = 60

export const metadata: Metadata = {
  title: '钢管内外壁清洗设备',
  description: 'KNG-RB-120、KNG-GC、KNN6-35 及 KNWZ6-45 金属管材内壁与外壁清洗成套设备与详细技术参数。',
  alternates: buildLocaleAlternates('/products', 'zh'),
}

const CATEGORY_ALIASES: Record<string, string> = {
  'steel-pipe-inner-wall-cleaning-equipment': 'inner-wall-cleaning',
  'steel-pipe-outer-wall-cleaning-equipment': 'outer-wall-cleaning',
}

export default async function ZhProductsPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string }>
}) {
  const sp = (await searchParams) ?? {}
  const activeParam = sp.category?.trim() || ''
  const resolvedSlug = CATEGORY_ALIASES[activeParam] || activeParam
  const [categories, products] = await Promise.all([getBackendCategories('zh'), getBackendProducts('zh')])

  const allGroups =
    categories.length > 0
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
      <PageHero
        locale="zh"
        crumb="清洗设备"
        eyebrow="核心装备"
        title="精密金属管材内壁与外壁清洗设备"
        text="所有标准机型最小起订量为 1 台（套）。您可将多款机型加入询价清单，一次性提交成套产线或单机报价需求。"
      />
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-12 lg:px-8 lg:py-16">
        <nav aria-label="设备分类" className="flex flex-wrap gap-2">
          <Link
            href="/zh/products"
            className={`rounded-md border px-4 py-2 text-sm font-semibold transition-colors ${!resolvedSlug ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-white text-navy hover:border-primary'}`}
          >
            全部设备
          </Link>
          <Link
            href="/zh/products?category=steel-pipe-inner-wall-cleaning-equipment"
            className={`rounded-md border px-4 py-2 text-sm font-semibold transition-colors ${resolvedSlug === 'inner-wall-cleaning' ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-white text-navy hover:border-primary'}`}
          >
            钢管内壁清洗设备
          </Link>
          <Link
            href="/zh/products?category=steel-pipe-outer-wall-cleaning-equipment"
            className={`rounded-md border px-4 py-2 text-sm font-semibold transition-colors ${resolvedSlug === 'outer-wall-cleaning' ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-white text-navy hover:border-primary'}`}
          >
            钢管外壁清洗设备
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
                    <ProductCard product={p} locale="zh" />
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
