import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { EngineeringBento } from '@/components/engineering-bento'
import { FacilityChapters } from '@/components/facility-chapters'
import { LAB, MACHINING } from '@/lib/site'
import { buildLocaleAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Capabilities',
  description: 'In-house CNC machining, QC laboratory instruments and pre-shipment testing at the KNG plant in Ningbo.',
  alternates: buildLocaleAlternates('/capabilities', 'en'),
}

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero crumb="Capabilities" eyebrow="Engineering & manufacturing" title="Machined, assembled and tested under one roof" text="A 600 m² plant (300 + 300 m²), three senior mechanical engineers, two automation electrical engineers and five technical service engineers." />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <EngineeringBento />
      </section>
      <section className="border-y border-border bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-2 lg:px-8">
          <div className="rounded-xl border border-border p-6">
            <h2 className="mb-4 font-display text-2xl font-extrabold text-navy">Machining equipment</h2>
            <table className="w-full text-sm">
              <tbody>
                {MACHINING.map(([n, q]) => (
                  <tr key={n} className="border-b border-border last:border-0">
                    <th scope="row" className="py-2.5 text-left font-medium text-navy">{n}</th>
                    <td className="py-2.5 text-right font-bold text-primary">{q}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-xl border border-border p-6">
            <h2 className="mb-4 font-display text-2xl font-extrabold text-navy">QC laboratory</h2>
            <table className="w-full text-sm">
              <tbody>
                {LAB.map(([m, d]) => (
                  <tr key={m} className="border-b border-border last:border-0">
                    <th scope="row" className="py-2.5 text-left font-bold text-navy">{m}</th>
                    <td className="py-2.5 text-right text-muted-foreground">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <h2 className="mb-3 font-display text-3xl font-extrabold text-navy">Before every shipment</h2>
        <ul className="mb-12 grid gap-4 md:grid-cols-3">
          {['100% no-load run-in', '0.7–1.0 MPa pressure test', 'Live material trial wash'].map((t) => (
            <li key={t} className="rounded-xl border border-border bg-white p-5 font-display text-lg font-extrabold text-navy">
              {t}
            </li>
          ))}
        </ul>
        <h2 className="mb-8 font-display text-3xl font-extrabold text-navy">The five workshop bays</h2>
        <FacilityChapters />
      </section>
    </>
  )
}
