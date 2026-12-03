'use client'

import Link from 'next/link'
import { ArrowUpRight, Check, Plus } from 'lucide-react'
import type { Product } from '@/lib/types'
import { useQuote } from '@/components/quote-provider'

export function AddToQuote({ product, className = '' }: { product: Product; className?: string }) {
  const { add, has } = useQuote()
  const added = has(product.slug)
  return (
    <button
      type="button"
      onClick={() => add(product.slug)}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${added ? 'border border-primary bg-white text-primary' : 'bg-primary text-primary-foreground hover:bg-cyan'} ${className}`}
    >
      {added ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
      {added ? 'In Quote Basket' : 'Add to Quote'}
    </button>
  )
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-primary hover:shadow-[0_20px_40px_-20px_rgba(2,132,199,0.45)]">
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-white" aria-label={`${product.code} details`}>
        <img
          src={product.image}
          alt={`${product.code} ${product.name}`}
          width={800}
          height={600}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded bg-navy px-2 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
          {product.mode === 'inner' ? 'Inner wall' : 'Outer wall'}
        </span>
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
      </Link>
      <div className="flex flex-1 flex-col gap-3 border-t border-border p-5">
        <div>
          <h3 className="font-display text-xl font-extrabold text-navy">{product.code}</h3>
          <p className="mt-1 text-sm font-medium text-foreground">{product.name}</p>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{product.short}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Key specifications">
          {product.tags.map((t) => (
            <li key={t} className="rounded border border-border bg-white px-2 py-1 text-xs font-semibold text-navy">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-2 pt-2">
          <AddToQuote product={product} className="flex-1" />
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex h-11 items-center gap-1 rounded-md border border-border px-3 text-sm font-semibold text-navy transition-colors hover:border-primary hover:text-primary"
          >
            Specs <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
