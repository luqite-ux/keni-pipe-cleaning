'use client'

import type { CSSProperties } from 'react'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Globe, Mail, Menu, Phone, ShoppingBag } from 'lucide-react'
import { COMPANY, IMG } from '@/lib/site'
import type { Product } from '@/lib/types'
import { useQuote } from '@/components/quote-provider'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from '@/components/ui/sheet'
import { ProductMegaMenu } from '@/components/anli-motion/original-product-mega-menu'
import {
  COMPANY_BY_LOCALE,
  getLocaleFromPathname,
  localizePath,
  NAV_BY_LOCALE,
  switchLocalePath,
  UI_TEXT,
  type Locale,
} from '@/lib/i18n'

export function SiteHeader({
  productsByLocale,
  navStyle,
}: {
  productsByLocale: Record<Locale, Product[]>
  navStyle?: CSSProperties
}) {
  const pathname = usePathname() || '/'
  const locale = getLocaleFromPathname(pathname)
  const products = productsByLocale[locale]
  const navItems = NAV_BY_LOCALE[locale]
  const companyInfo = COMPANY_BY_LOCALE[locale]
  const t = UI_TEXT[locale]
  const { items, setOpen } = useQuote()
  const [mega, setMega] = useState(false)
  const [mobile, setMobile] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hoverOpenAt = useRef(0)

  const enHref = switchLocalePath(pathname, 'en')
  const zhHref = switchLocalePath(pathname, 'zh')

  useEffect(() => {
    setMega(false)
    setMobile(false)
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
  }, [pathname, locale])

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
          <p className="tracking-wide">{companyInfo.topBar}</p>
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
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-4 lg:px-8">
          <Link
            href={localizePath('/', locale)}
            aria-label={locale === 'zh' ? '宁波科尼管洁净科技有限公司首页' : 'KENI TUBE — Ningbo Keni Pipe Cleaning Technology, home'}
            className="min-w-0 shrink-0"
          >
            <img src={IMG.logoDark} alt="KENI TUBE" width={200} height={40} loading="eager" className="h-7 w-auto object-contain sm:h-10" />
          </Link>

          <nav aria-label={locale === 'zh' ? '主导航' : 'Primary'} className="hidden items-center gap-0.5 xl:flex">
            {navItems.map((n) => {
              const targetHref = localizePath(n.href, locale)
              const active = pathname === targetHref || (n.href !== '/' && pathname.startsWith(`${targetHref}/`))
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
                      className={`hq-typo flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-ring ${active || mega ? 'text-primary' : 'text-navy'}`}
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
                  href={targetHref}
                  aria-current={active ? 'page' : undefined}
                  style={navStyle}
                  data-hq-typo="home.header.nav_item"
                  className={`hq-typo relative rounded-md px-2.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors hover:text-primary ${active ? 'text-primary' : 'text-navy'}`}
                >
                  {n.label}
                  {active && <span className="absolute inset-x-2.5 -bottom-[13px] h-0.5 bg-primary" aria-hidden="true" />}
                </Link>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              role="group"
              aria-label={locale === 'zh' ? '切换语言' : 'Language switcher'}
              className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-md border border-border bg-white p-0.5 text-xs font-semibold sm:h-10"
            >
              <Globe className="mx-1.5 hidden h-3.5 w-3.5 shrink-0 text-muted-foreground sm:block" aria-hidden="true" />
              <Link
                href={enHref}
                aria-current={locale === 'en' ? 'true' : undefined}
                className={`shrink-0 whitespace-nowrap rounded px-1.5 py-1 transition-colors sm:px-2 sm:py-1.5 ${locale === 'en' ? 'bg-navy text-white' : 'text-navy hover:text-primary'}`}
              >
                EN
              </Link>
              <Link
                href={zhHref}
                aria-current={locale === 'zh' ? 'true' : undefined}
                className={`shrink-0 whitespace-nowrap rounded px-1.5 py-1 transition-colors sm:px-2 sm:py-1.5 ${locale === 'zh' ? 'bg-navy text-white' : 'text-navy hover:text-primary'}`}
              >
                中文
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="relative inline-flex h-9 items-center gap-2 rounded-md bg-primary px-2.5 text-sm font-semibold whitespace-nowrap text-primary-foreground transition-colors hover:bg-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-10 sm:px-3.5"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t.quoteBasket}</span>
              <span className="sr-only">{t.itemsCount(items.length)}</span>
              {items.length > 0 && (
                <span aria-hidden="true" className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-navy">
                  {items.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobile(true)}
              aria-label={t.openMenu}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-navy sm:h-10 sm:w-10 xl:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <ProductMegaMenu open={mega} products={products} locale={locale} onMouseEnter={openMega} onClose={() => setMega(false)} />
      </div>

      <Sheet open={mobile} onOpenChange={setMobile}>
        <SheetContent side="left" className="w-80 bg-white p-0">
          <SheetHeader className="border-b border-border p-4">
            <SheetTitle className="font-display text-navy">{t.menuTitle}</SheetTitle>
          </SheetHeader>
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <Globe className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <SheetClose asChild>
              <Link
                href={enHref}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${locale === 'en' ? 'bg-navy text-white' : 'border border-border text-navy'}`}
              >
                English
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link
                href={zhHref}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${locale === 'zh' ? 'bg-navy text-white' : 'border border-border text-navy'}`}
              >
                简体中文
              </Link>
            </SheetClose>
          </div>
          <nav aria-label={locale === 'zh' ? '移动端导航' : 'Mobile'} className="flex flex-col p-2">
            {navItems.map((n) => (
              <SheetClose asChild key={n.href}>
                <Link
                  href={localizePath(n.href, locale)}
                  style={navStyle}
                  data-hq-typo="home.header.nav_item"
                  className="hq-typo rounded-md px-3 py-3 text-sm font-semibold text-navy hover:bg-white hover:text-primary"
                >
                  {n.label}
                </Link>
              </SheetClose>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  )
}
