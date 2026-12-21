'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Product } from '@/lib/types'
import { localizePath, UI_TEXT, type Locale } from '@/lib/i18n'

export function ProductMegaMenu({
  open,
  products,
  locale = 'en',
  onMouseEnter,
  onClose,
}: {
  open: boolean
  products: Product[]
  locale?: Locale
  onMouseEnter: () => void
  onClose?: () => void
}) {
  const t = UI_TEXT[locale]
  return (
    <div
      id="mega-menu"
      data-anli-component="original-product-mega-menu"
      onMouseEnter={onMouseEnter}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a')) onClose?.()
      }}
      className={`absolute inset-x-0 top-full hidden border-b border-border bg-white shadow-[0_24px_40px_-24px_rgba(11,31,51,0.35)] transition-all duration-200 xl:block ${open ? 'visible translate-y-0 opacity-100' : 'pointer-events-none invisible -translate-y-2 opacity-0'}`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-4 gap-4 px-8 py-6">
        {products.map((p) => (
          <Link
            key={p.slug}
            href={localizePath(`/products/${p.slug}`, locale)}
            tabIndex={open ? 0 : -1}
            className="group overflow-hidden rounded-lg border border-border bg-white transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
          >
            <div className="aspect-[4/3] overflow-hidden bg-white">
              <img
                src={p.image}
                alt={`${p.code} ${p.name}`}
                width={400}
                height={300}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col gap-1 border-t border-border p-3">
              <span className="font-display text-sm font-bold text-navy">{p.code}</span>
              <span className="line-clamp-2 text-xs text-muted-foreground">{p.short}</span>
              <span className="mt-1 text-xs font-semibold text-primary">
                {p.mode === 'inner' ? t.innerWallSeries : t.outerWallSeries}
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="border-t border-border bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-8 py-3 text-sm">
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={localizePath('/products?category=steel-pipe-inner-wall-cleaning-equipment', locale)}
              tabIndex={open ? 0 : -1}
              className="font-semibold text-navy transition-colors hover:text-primary"
            >
              {t.innerWallCleaning}
            </Link>
            <Link
              href={localizePath('/products?category=steel-pipe-outer-wall-cleaning-equipment', locale)}
              tabIndex={open ? 0 : -1}
              className="font-semibold text-navy transition-colors hover:text-primary"
            >
              {t.outerWallCleaning}
            </Link>
          </div>
          <Link
            href={localizePath('/products', locale)}
            tabIndex={open ? 0 : -1}
            className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
          >
            {t.viewAllProducts} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}
