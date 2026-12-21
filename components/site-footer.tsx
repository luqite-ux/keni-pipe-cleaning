'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { COMPANY, IMG } from '@/lib/site'
import type { Product } from '@/lib/types'
import { COMPANY_BY_LOCALE, getLocaleFromPathname, localizePath, NAV_BY_LOCALE, UI_TEXT, type Locale } from '@/lib/i18n'

export function SiteFooter({
  productsByLocale,
  contactEmail,
}: {
  productsByLocale: Record<Locale, Product[]>
  contactEmail?: string
}) {
  const pathname = usePathname() || '/'
  const locale = getLocaleFromPathname(pathname)
  const products = productsByLocale[locale]
  const navItems = NAV_BY_LOCALE[locale]
  const companyInfo = COMPANY_BY_LOCALE[locale]
  const t = UI_TEXT[locale]
  const displayEmail = contactEmail?.trim() || COMPANY.email

  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-4">
          <Link
            href={localizePath('/', locale)}
            aria-label={locale === 'zh' ? '宁波科尼管洁净科技有限公司首页' : 'KENI TUBE — Ningbo Keni Pipe Cleaning Technology, home'}
            className="self-start"
          >
            <img src={IMG.logoLight} alt="KENI TUBE" width={200} height={40} loading="lazy" className="h-9 w-auto object-contain sm:h-10" />
          </Link>
          <p className="text-sm leading-relaxed">{companyInfo.footerTagline}</p>
        </div>
        <nav aria-label={locale === 'zh' ? '页脚产品导航' : 'Footer products'}>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">{t.footerEquipment}</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={localizePath(`/products/${p.slug}`, locale)} className="transition-colors hover:text-cyan">
                  {locale === 'zh' ? `${p.code} ${p.name}` : p.code}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={locale === 'zh' ? '页脚公司导航' : 'Footer company'}>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">{t.footerCompany}</h2>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {navItems
              .filter((n) => !n.mega)
              .map((n) => (
                <li key={n.href}>
                  <Link href={localizePath(n.href, locale)} className="transition-colors hover:text-cyan">
                    {n.label}
                  </Link>
                </li>
              ))}
            <li>
              <Link href={localizePath('/privacy-policy', locale)} className="transition-colors hover:text-cyan">
                {t.footerPrivacy}
              </Link>
            </li>
          </ul>
        </nav>
        <address className="flex flex-col gap-2 text-sm not-italic">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-widest text-white">{t.footerContact}</h2>
          <p>{companyInfo.address}</p>
          {COMPANY.mobiles.map((m) => (
            <a key={m} href={`tel:${m.replace(/\s/g, '')}`} className="hover:text-cyan">
              {t.mobileLabel} {m}
            </a>
          ))}
          <a href={`tel:${COMPANY.landline}`} className="hover:text-cyan">
            {t.landlineLabel} {COMPANY.landline}
          </a>
          <a href={`mailto:${displayEmail}`} className="hover:text-cyan">
            {displayEmail}
          </a>
        </address>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs lg:px-8">{companyInfo.copyright(new Date().getFullYear())}</p>
      </div>
    </footer>
  )
}
