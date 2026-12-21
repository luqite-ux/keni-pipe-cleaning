import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { KpiBar } from '@/components/kpi-bar'
import { COMPANY, IMG } from '@/lib/site'
import { buildLocaleAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'About',
  description: 'Ningbo Keni Pipe Cleaning Technology Co., Ltd. (KNG), established 2014, builds precision pipe cleaning equipment in Zhenhai, Ningbo.',
  alternates: buildLocaleAlternates('/about', 'en'),
}

const TEAM = [
  ['3', 'Senior mechanical engineers'],
  ['2', 'Automation electrical engineers'],
  ['5', 'Technical service engineers'],
]

const PILLARS = [
  'National High-Tech Enterprise (GR202333101403) and National Technology-Based SME.',
  'ISO 9001:2015 Quality Management (HBC23Q0383R0S) & GB/T 29490-2013 IP Management.',
  '2026 Zhenhai District Enterprise Engineering Technology R&D Center.',
  'In-house CNC machining (850 machining center, 3× wire EDM, 3× CNC lathes, 4× milling machines) and full QC laboratory.',
  'Every unit completes 100% no-load run-in, 0.7–1.0 MPa pressure testing, and a live material trial wash prior to shipment.',
]

const PROFILE_FACTS = [
  ['Established', 'August 2014'],
  ['Brand & IP', 'KNG (Class 7 TM) · 15 Granted Patents'],
  ['Workshop', '600 m² (300 + 300 m²) · Zhenhai, Ningbo'],
  ['Coverage', 'φ6–φ120 mm Inner & Outer Wall Systems'],
]

export default function AboutPage() {
  return (
    <>
      <PageHero crumb="About" eyebrow="Company" title="Ningbo Keni Pipe Cleaning Technology Co., Ltd." text="Brand KNG. A specialist manufacturer of precision metal pipe inner-wall and outer-wall cleaning equipment since August 2014." />
      <KpiBar />
      <section className="mx-auto grid max-w-7xl items-stretch gap-10 px-4 py-16 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-3xl font-extrabold text-navy">One focus: clean tube</h2>
            <p className="leading-relaxed text-muted-foreground">
              KNG designs, machines and tests its own cleaning systems. Three core technologies cover the range: flexible shaft brush (FSB), GC sponge pigging (PIG) and hydrodynamic cavitation (HC).
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Our plant covers 600 m² (300 + 300 m²) at {COMPANY.address}. Fifteen granted national patents and a registered Class 7 KNG trademark protect the technology.
            </p>
            <ul className="mt-1 grid grid-cols-3 gap-3">
              {TEAM.map(([n, l]) => (
                <li key={l} className="rounded-xl border border-border bg-white p-4">
                  <p className="font-display text-3xl font-extrabold text-primary">{n}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{l}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-surface p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Manufacturing & Compliance Standards</span>
            </div>
            <ul className="mt-3.5 flex flex-col gap-2.5 text-sm leading-relaxed text-muted-foreground">
              {PILLARS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {PROFILE_FACTS.map(([label, value]) => (
              <div key={label} className="rounded-xl border border-border bg-white px-4 py-3">
                <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/capabilities"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-cyan"
            >
              Inspect Capabilities & QC Lab <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/certifications"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-white px-5 text-sm font-semibold text-navy transition-colors hover:border-primary hover:text-primary"
            >
              View 7 Qualifications <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="grid gap-4">
          <img src={IMG.gate} alt="Plant entrance at Xiepu Town" width={1200} height={750} loading="lazy" className="aspect-[16/10] w-full rounded-xl border border-border object-cover" />
          <img src={IMG.assembly} alt="Assembly bay with control cabinets and packed parts" width={1200} height={750} loading="lazy" className="aspect-[16/10] w-full rounded-xl border border-border object-cover" />
        </div>
      </section>
    </>
  )
}
