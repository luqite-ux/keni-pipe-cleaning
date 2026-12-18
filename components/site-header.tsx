'use client'

import type { CSSProperties } from 'react'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Mail, Menu, Phone, ShoppingBag } from 'lucide-react'
import { COMPANY, IMG, NAV } from '@/lib/site'
import type { Product } from '@/lib/types'
import { useQuote } from '@/components/quote-provider'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from '@/components/ui/sheet'
import { ProductMegaMenu } from '@/components/anli-motion/original-product-mega-menu'

export function SiteHeader({ products, navStyle }: { products: Product[]; navStyle?: CSSProperties }) {
  const pathname = usePathname()
  const { items, setOpen } = useQuote()
  const [mega, setMega] = useState(false)
  const [mobile, setMobile] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hoverOpenAt = useRef(0)

  useEffect(() => {
    setMega(false)
    setMobile(false)
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMega(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    hoverOpenAt.current = Date.now()
    setMega(true)
  }
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMega(false), 120)
  }
  const toggleMegaByClick = () => {
    setMega((prev) => {
      if (prev && Date.now() - hoverOpenAt.current < 400) return true
      return !prev
    })
  }

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="hidden bg-navy text-xs text-slate-200 md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 lg:px-8">
          <p className="tracking-wide">Precision metal pipe inner-wall and outer-wall cleaning equipment · Ningbo, China</p>
          <div className="flex items-center gap-6">
            <a href={`tel:${COMPANY.mobiles[0].replace(/\s/g, '')}`} className="flex items-center gap-1.5 transition-colors hover:text-cyan">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {COMPANY.mobiles[0]}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-1.5 transition-colors hover:text-cyan">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {COMPANY.email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-white/95 backdrop-blur" onMouseLeave={closeMega}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:px-8">
          <Link href="/" aria-label="KENI TUBE — Ningbo Keni Pipe Cleaning Technology, home" className="shrink-0">
            <img src={IMG.logoDark} alt="KENI TUBE" width={200} height={40} loading="eager" className="h-9 w-auto object-contain sm:h-10" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
            {NAV.map((n) => {
              const active = pathname === n.href || (n.href !== '/' && pathname.startsWith(n.href))
              if (n.mega) {
                return (
                  <div key={n.href} onMouseEnter={openMega} className="relative">
                    <button
                      type="button"
                      aria-expanded={mega}
                      aria-controls="mega-menu"
                      onClick={toggleMegaByClick}
                      style={navStyle}
                      data-hq-typo="home.header.nav_item"
                      className={`hq-typo flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-ring ${active || mega ? 'text-primary' : 'text-navy'}`}
                    >
                      {n.label}
                      <ChevronDown className={`h-4 w-4 transition-transform ${mega ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                  </div>
                )
              }
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? 'page' : undefined}
                  style={navStyle}
                  data-hq-typo="home.header.nav_item"
                  className={`hq-typo relative rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:text-primary ${active ? 'text-primary' : 'text-navy'}`}
                >
                  {n.label}
                  {active && <span className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-primary" aria-hidden="true" />}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="relative inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Quote Basket</span>
              <span className="sr-only">{items.length} items</span>
              {items.length > 0 && (
                <span aria-hidden="true" className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-navy">
                  {items.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobile(true)}
              aria-label="Open menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-navy xl:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <ProductMegaMenu open={mega} products={products} onMouseEnter={openMega} onClose={() => setMega(false)} />
      </div>

      <Sheet open={mobile} onOpenChange={setMobile}>
        <SheetContent side="left" className="w-80 bg-white p-0">
          <SheetHeader className="border-b border-border p-4">
            <SheetTitle className="font-display text-navy">Menu</SheetTitle>
          </SheetHeader>
          <nav aria-label="Mobile" className="flex flex-col p-2">
            {NAV.map((n) => (
              <SheetClose asChild key={n.href}>
                <Link href={n.href} style={navStyle} data-hq-typo="home.header.nav_item" className="hq-typo rounded-md px-3 py-3 text-sm font-semibold text-navy hover:bg-white hover:text-primary">
                  {n.label}
                </Link>
              </SheetClose>
            ))}
            <div className="mt-2 border-t border-border px-3 pt-4 text-sm text-muted-foreground">
              <p>{COMPANY.mobiles[0]}</p>
              <p>{COMPANY.email}</p>
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  )
}
