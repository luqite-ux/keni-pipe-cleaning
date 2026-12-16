'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, RotateCcw, SlidersHorizontal } from 'lucide-react'
import type { Product } from '@/lib/types'
import { AddToQuote } from '@/components/product-card'
import { CategoryHoverMotion } from '@/components/anli-motion/original-hover-motion'

type Mode = 'inner' | 'outer'
type Shape = 'straight' | 'coil'

const INNER_PRESETS = [10, 20, 35, 60, 100]
const OUTER_PRESETS = [10, 20, 32, 45]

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

  const presets = mode === 'inner' ? INNER_PRESETS : OUTER_PRESETS

  const handleModeChange = (next: Mode) => {
    setMode(next)
    if (next === 'outer') {
      setShape('straight')
      if (size > 45) setSize(25)
    }
  }

  const handleReset = () => {
    setMode('inner')
    setShape('straight')
    setSize(20)
  }

  const segDark = (active: boolean, disabled = false) =>
    `flex-1 rounded-md px-3.5 py-2 text-sm font-semibold transition-all ${
      disabled
        ? 'cursor-not-allowed border border-white/10 bg-white/5 text-slate-400'
        : active
          ? 'border border-cyan bg-primary text-white shadow-sm'
          : 'border border-white/15 bg-white/5 text-slate-200 hover:border-white/40 hover:bg-white/10'
    }`

  const gridClass =
    matches.length === 1
      ? 'grid grid-cols-1 gap-6'
      : matches.length === 2
        ? 'grid grid-cols-1 gap-6 md:grid-cols-2'
        : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'

  return (
    <CategoryHoverMotion>
      <div id="sec-categories" className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        {/* Top dark precision control console */}
        <div className="bg-navy px-5 py-6 text-white sm:px-7 lg:px-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/20 text-cyan">
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan">Selection Console</p>
                <p className="text-xs text-slate-300">Filter by cleaning surface, tube geometry and diameter</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-white/35 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Step 1: Surface */}
            <fieldset className="flex flex-col gap-2 lg:col-span-3">
              <legend className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
                1. Surface to clean
              </legend>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-pressed={mode === 'inner'}
                  onClick={() => handleModeChange('inner')}
                  className={segDark(mode === 'inner')}
                >
                  Inner wall
                </button>
                <button
                  type="button"
                  aria-pressed={mode === 'outer'}
                  onClick={() => handleModeChange('outer')}
                  className={segDark(mode === 'outer')}
                >
                  Outer wall
                </button>
              </div>
            </fieldset>

            {/* Step 2: Tube form */}
            <fieldset className="flex flex-col gap-2 lg:col-span-3">
              <legend className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
                2. Tube form
              </legend>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-pressed={shape === 'straight'}
                  onClick={() => setShape('straight')}
                  className={segDark(shape === 'straight')}
                >
                  Straight
                </button>
                <button
                  type="button"
                  disabled={mode === 'outer'}
                  aria-pressed={mode === 'inner' && shape === 'coil'}
                  onClick={() => setShape('coil')}
                  className={segDark(mode === 'inner' && shape === 'coil', mode === 'outer')}
                >
                  Coiled
                </button>
              </div>
            </fieldset>

            {/* Step 3: Diameter slider + quick presets */}
            <div className="flex flex-col gap-2 lg:col-span-6">
              <label htmlFor="matcher-size" className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
                  3. {mode === 'inner' ? 'Bore diameter' : 'Outer diameter'}
                </span>
                <output className="font-mono text-xl font-extrabold tracking-tight text-cyan sm:text-2xl">
                  φ{size} mm
                </output>
              </label>
              <input
                id="matcher-size"
                type="range"
                min={6}
                max={120}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-[#29ABE2]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <span className="font-mono text-[11px] text-slate-400">Range: φ6–φ120 mm</span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {presets.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSize(val)}
                      className={`rounded px-2 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                        size === val
                          ? 'bg-cyan text-navy'
                          : 'border border-white/15 bg-white/5 text-slate-300 hover:border-cyan/60 hover:text-white'
                      }`}
                    >
                      φ{val}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Result summary strip */}
        <div
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-white px-5 py-3.5 sm:px-7 lg:px-8"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-navy">
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 font-mono text-[11px] text-white">
              {matches.length}
            </span>
            <span>
              {matches.length > 0
                ? `Matching system${matches.length > 1 ? 's' : ''}`
                : 'Custom configuration required'}
            </span>
            <span className="hidden text-muted-foreground sm:inline">·</span>
            <span className="hidden font-normal normal-case tracking-normal text-muted-foreground sm:inline">
              {mode === 'inner' ? 'Inner wall' : 'Outer wall'} · {shape === 'coil' ? 'Coiled tube' : 'Straight tube'} · φ{size} mm
            </span>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            Need custom sizing? Talk to engineering
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Matched equipment cards */}
        <div className="p-5 sm:p-7 lg:p-8">
          {matches.length === 0 ? (
            <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-dashed border-border bg-white p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-display text-lg font-bold text-navy">
                  Outside standard catalogue range (φ{size} mm)
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Share your tube alloy, bore/OD, length and residue profile. Our engineering team designs dedicated cleaning lines and runs sample tube trials.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cyan"
              >
                Request custom proposal
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : matches.length === 1 ? (
            matches.map((p) => (
              <article
                key={p.slug}
                className="grid overflow-hidden rounded-xl border border-border bg-white transition-all hover:border-primary hover:shadow-md lg:grid-cols-[minmax(0,22rem)_1fr]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:h-full">
                  <img
                    src={p.image}
                    alt={`${p.code} ${p.name}`}
                    width={640}
                    height={400}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded bg-navy/90 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                    {p.mode === 'inner' ? 'Inner Wall' : 'Outer Wall'}
                  </span>
                </div>
                <div className="flex flex-col justify-between gap-4 p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-extrabold text-navy">{p.code}</h3>
                      <span className="rounded-md border border-border bg-white px-2.5 py-1 font-mono text-xs font-semibold text-primary">
                        φ{p.bore[0]}–φ{p.bore[1]} mm
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-navy/85">{p.name}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.short}</p>
                    {p.tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {p.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-border bg-white px-2 py-0.5 font-mono text-xs text-navy"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
                    <AddToQuote product={p} />
                    <Link
                      href={`/products/${p.slug}`}
                      className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border px-4 text-sm font-semibold text-navy transition-colors hover:border-primary hover:text-primary"
                    >
                      Full specifications
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className={gridClass}>
              {matches.map((p) => (
                <article
                  key={p.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white transition-all hover:border-primary hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border">
                    <img
                      src={p.image}
                      alt={`${p.code} ${p.name}`}
                      width={640}
                      height={400}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-3 top-3 rounded bg-navy/90 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      {p.mode === 'inner' ? 'Inner Wall' : 'Outer Wall'}
                    </span>
                    <span className="absolute right-3 top-3 rounded bg-white/95 px-2 py-0.5 font-mono text-[11px] font-bold text-navy shadow-sm">
                      φ{p.bore[0]}–φ{p.bore[1]} mm
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl font-extrabold text-navy">{p.code}</h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{p.short}</p>
                    {p.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {p.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-border bg-white px-2 py-0.5 font-mono text-[11px] text-navy"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-4">
                      <AddToQuote product={p} />
                      <Link
                        href={`/products/${p.slug}`}
                        className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline"
                      >
                        Specs
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </CategoryHoverMotion>
  )
}
