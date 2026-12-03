'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import type { Product } from '@/lib/types'
import { AddToQuote } from '@/components/product-card'
import { CategoryHoverMotion } from '@/components/anli-motion/original-hover-motion'

type Mode = 'inner' | 'outer'
type Shape = 'straight' | 'coil'

export function TubeMatcher({ products }: { products: Product[] }) {
  const [mode, setMode] = useState<Mode>('inner')
  const [shape, setShape] = useState<Shape>('straight')
  const [size, setSize] = useState(20)

  const matches = useMemo(() => {
    return products.filter((p) => {
      if (p.mode !== mode) return false
      if (size < p.bore[0] || size > p.bore[1]) return false
      if (mode === 'inner' && shape === 'coil' && !p.coil) return false
      return true
    })
  }, [mode, products, shape, size])

  const seg = (active: boolean) =>
    `flex-1 rounded-md border px-3 py-2.5 text-sm font-semibold transition-colors ${active ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-white text-navy hover:border-primary'}`

  return (
    <CategoryHoverMotion>
    <div id="sec-categories" className="grid gap-8 rounded-xl border border-border bg-white p-6 lg:grid-cols-[minmax(0,22rem)_1fr] lg:p-8">
      <div className="flex flex-col gap-6">
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1 text-sm font-bold text-navy">Surface to clean</legend>
          <div className="flex gap-2">
            <button type="button" aria-pressed={mode === 'inner'} onClick={() => setMode('inner')} className={seg(mode === 'inner')}>
              Inner wall
            </button>
            <button
              type="button"
              aria-pressed={mode === 'outer'}
              onClick={() => {
                setMode('outer')
                setShape('straight')
              }}
              className={seg(mode === 'outer')}
            >
              Outer wall
            </button>
          </div>
        </fieldset>
        {mode === 'inner' && (
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 text-sm font-bold text-navy">Tube form</legend>
            <div className="flex gap-2">
              <button type="button" aria-pressed={shape === 'straight'} onClick={() => setShape('straight')} className={seg(shape === 'straight')}>
                Straight
              </button>
              <button type="button" aria-pressed={shape === 'coil'} onClick={() => setShape('coil')} className={seg(shape === 'coil')}>
                Coiled
              </button>
            </div>
          </fieldset>
        )}
        <div className="flex flex-col gap-2">
          <label htmlFor="matcher-size" className="flex items-baseline justify-between text-sm font-bold text-navy">
            {mode === 'inner' ? 'Bore diameter' : 'Outer diameter'}
            <output className="font-display text-2xl font-extrabold text-primary">φ{size} mm</output>
          </label>
          <input
            id="matcher-size"
            type="range"
            min={6}
            max={120}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="h-2 w-full cursor-pointer accent-[#0284C7]"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>φ6</span>
            <span>φ120</span>
          </div>
        </div>
      </div>

      <div aria-live="polite" className="flex flex-col gap-4">
        <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
          {matches.length > 0 ? `${matches.length} matching machine${matches.length > 1 ? 's' : ''}` : 'No direct match'}
        </p>
        {matches.length === 0 && (
          <p className="rounded-lg border border-dashed border-border p-5 text-sm text-muted-foreground">
            This combination is outside our standard ranges. Send your tube details and our engineers will advise on a custom solution.
            <Link href="/contact" className="ml-1 font-semibold text-primary hover:underline">
              Contact us
            </Link>
          </p>
        )}
        {matches.map((p) => (
          <div key={p.slug} className="flex flex-col gap-4 rounded-lg border border-border bg-white p-4 transition-all hover:border-primary hover:shadow-lg sm:flex-row sm:items-center">
            <img src={p.image} alt={`${p.code} machine`} width={352} height={256} loading="lazy" className="h-32 w-full rounded-md object-cover sm:w-44" />
            <div className="flex flex-1 flex-col gap-2">
              <h3 className="font-display text-xl font-extrabold text-navy">{p.code}</h3>
              <p className="text-sm text-muted-foreground">{p.short}</p>
              <div className="flex flex-wrap items-center gap-2">
                <AddToQuote product={p} />
                <Link href={`/products/${p.slug}`} className="text-sm font-semibold text-primary hover:underline">
                  Full specifications
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </CategoryHoverMotion>
  )
}
