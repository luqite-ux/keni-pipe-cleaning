'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Trash2 } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import type { Product } from '@/lib/types'
import { InquiryForm } from '@/components/inquiry-form'
import { getLocaleFromPathname, UI_TEXT, type Locale } from '@/lib/i18n'

type QuoteCtx = {
  items: string[]
  add: (slug: string) => void
  remove: (slug: string) => void
  has: (slug: string) => boolean
  clear: () => void
  open: boolean
  setOpen: (v: boolean) => void
}

const Ctx = createContext<QuoteCtx | null>(null)

export function useQuote() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useQuote must be used inside QuoteProvider')
  return c
}

export function QuoteProvider({
  children,
  productsByLocale,
}: {
  children: React.ReactNode
  productsByLocale: Record<Locale, Product[]>
}) {
  const pathname = usePathname() || '/'
  const locale = getLocaleFromPathname(pathname)
  const products = productsByLocale[locale]
  const t = UI_TEXT[locale]
  const [items, setItems] = useState<string[]>([])
  const [open, setOpen] = useState(false)

  const add = useCallback((slug: string) => {
    setItems((prev) => (prev.includes(slug) ? prev : [...prev, slug]))
    setOpen(true)
  }, [])
  const remove = useCallback((slug: string) => setItems((p) => p.filter((s) => s !== slug)), [])
  const clear = useCallback(() => setItems([]), [])
  const has = useCallback((slug: string) => items.includes(slug), [items])

  const value = useMemo(
    () => ({ items, add, remove, has, clear, open, setOpen }),
    [items, add, remove, has, clear, open],
  )

  const selected = products.filter((p) => items.includes(p.slug))

  return (
    <Ctx.Provider value={value}>
      {children}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-full gap-0 overflow-y-auto bg-white p-0 sm:max-w-md">
          <SheetHeader className="border-b border-border bg-navy p-5 text-white">
            <SheetTitle className="font-display text-xl text-white">{t.basketTitle}</SheetTitle>
            <SheetDescription className="text-slate-300">{t.basketDesc}</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-5 p-5">
            {selected.length === 0 ? (
              <p className="rounded-md border border-dashed border-border p-4 text-sm text-muted-foreground">{t.basketEmpty}</p>
            ) : (
              <ul className="flex flex-col gap-3">
                {selected.map((p) => (
                  <li key={p.slug} className="flex items-center gap-3 rounded-md border border-border bg-white p-2">
                    <img src={p.image} alt="" width={56} height={56} loading="lazy" className="h-14 w-14 rounded object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm font-bold text-navy">{p.code}</p>
                      <p className="truncate text-xs text-muted-foreground">{p.tags.slice(0, 2).join(' · ')}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(p.slug)}
                      aria-label={t.removeFromBasket(p.code)}
                      className="rounded-md p-2 text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <InquiryForm items={selected.map((p) => p.code)} onSent={clear} idPrefix="drawer" />
          </div>
        </SheetContent>
      </Sheet>
    </Ctx.Provider>
  )
}
