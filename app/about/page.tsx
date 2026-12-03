import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { KpiBar } from '@/components/kpi-bar'
import { COMPANY, IMG } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About',
  description: 'Ningbo Keni Pipe Cleaning Technology Co., Ltd. (KNG), established 2014, builds precision pipe cleaning equipment in Zhenhai, Ningbo.',
}

const TEAM = [
  ['3', 'Senior mechanical engineers'],
  ['2', 'Automation electrical engineers'],
  ['5', 'Technical service engineers'],
]

export default function AboutPage() {
  return (
    <>
      <PageHero crumb="About" eyebrow="Company" title="Ningbo Keni Pipe Cleaning Technology Co., Ltd." text="Brand KNG. A specialist manufacturer of precision metal pipe inner-wall and outer-wall cleaning equipment since August 2014." />
      <KpiBar />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-3xl font-extrabold text-navy">One focus: clean tube</h2>
          <p className="leading-relaxed text-muted-foreground">
            KNG designs, machines and tests its own cleaning systems. Three core technologies cover the range: flexible shaft brush (FSB), GC sponge pigging (PIG) and hydrodynamic cavitation (HC).
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Our plant covers 600 m² (300 + 300 m²) at {COMPANY.address}. Fifteen granted national patents and a registered Class 7 KNG trademark protect the technology.
          </p>
          <ul className="mt-2 grid grid-cols-3 gap-3">
            {TEAM.map(([n, l]) => (
              <li key={l} className="rounded-xl border border-border bg-white p-4">
                <p className="font-display text-3xl font-extrabold text-primary">{n}</p>
                <p className="text-xs text-muted-foreground">{l}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-4">
          <img src={IMG.gate} alt="Plant entrance at Xiepu Town" width={1200} height={750} loading="lazy" className="aspect-[16/10] w-full rounded-xl border border-border object-cover" />
          <img src={IMG.assembly} alt="Assembly bay with control cabinets and packed parts" width={1200} height={750} loading="lazy" className="aspect-[16/10] w-full rounded-xl border border-border object-cover" />
        </div>
      </section>
    </>
  )
}
