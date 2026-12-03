import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check } from 'lucide-react'
import { PRODUCTS, getProduct } from '@/lib/site'
import { PageHero } from '@/components/page-hero'
import { AddToQuote, ProductCard } from '@/components/product-card'

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = getProduct(slug)
  if (!p) return {}
  return { title: `${p.code} ${p.name}`, description: p.short }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = getProduct(slug)
  if (!p) notFound()
  const related = PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 3)

  return (
    <>
      <PageHero crumb={p.code} eyebrow={p.category} title={`${p.code} ${p.name}`} text={p.short} />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col gap-4">
          <div className="overflow-hidden rounded-xl border border-border bg-white">
            <img src={p.image} alt={`${p.code} ${p.name}`} className="aspect-[4/3] w-full object-cover" />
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
