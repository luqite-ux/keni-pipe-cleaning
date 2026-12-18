import Link from 'next/link'
import { COMPANY, IMG, NAV } from '@/lib/site'
import type { Product } from '@/lib/types'

export function SiteFooter({ products, contactEmail }: { products: Product[]; contactEmail?: string }) {
  const displayEmail = contactEmail?.trim() || COMPANY.email
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-4">
          <Link href="/" aria-label="KENI TUBE — Ningbo Keni Pipe Cleaning Technology, home" className="self-start">
            <img src={IMG.logoLight} alt="KENI TUBE" width={200} height={40} loading="lazy" className="h-9 w-auto object-contain sm:h-10" />
          </Link>
          <p className="text-sm leading-relaxed">
            Specialist manufacturer of precision metal pipe inner-wall and outer-wall cleaning equipment, established 2014.
          </p>
        </div>
        <nav aria-label="Footer products">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Equipment</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="transition-colors hover:text-cyan">
                  {p.code}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer company">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Company</h2>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {NAV.filter((n) => !n.mega).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-cyan">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy-policy" className="transition-colors hover:text-cyan">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </nav>
        <address className="flex flex-col gap-2 text-sm not-italic">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-widest text-white">Contact</h2>
          <p>{COMPANY.address}</p>
          {COMPANY.mobiles.map((m) => (
            <a key={m} href={`tel:${m.replace(/\s/g, '')}`} className="hover:text-cyan">
              Mobile {m}
            </a>
          ))}
          <a href={`tel:${COMPANY.landline}`} className="hover:text-cyan">
            Landline {COMPANY.landline}
          </a>
          <a href={`mailto:${displayEmail}`} className="hover:text-cyan">
            {displayEmail}
          </a>
        </address>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs lg:px-8">
          Copyright © {new Date().getFullYear()} Ningbo Keni Pipe Cleaning Technology Co., Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
