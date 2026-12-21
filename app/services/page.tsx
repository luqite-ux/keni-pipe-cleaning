import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { WorkflowSteps } from '@/components/workflow-steps'
import { buildLocaleAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Sample tube trial cleaning, production line integration, and ongoing spare parts and maintenance support from KNG.',
  alternates: buildLocaleAlternates('/services', 'en'),
}

const SERVICES = [
  { title: 'Sample tube trial cleaning', text: 'Send sample tubes and we clean them on the matching KNG process. Lead time is confirmed once we know your sample specifications and contamination.' },
  { title: 'Production line integration', text: 'We integrate machines into drawing, annealing, finishing and packaging lines, working from your layout drawings.' },
  { title: 'Pre-shipment verification', text: 'Each machine receives a 100% no-load run-in, a 0.7–1.0 MPa pressure test and a live material trial wash.' },
  { title: 'Spare parts & maintenance support', text: 'Five dedicated technical service engineers provide ongoing spare parts supply and maintenance support.' },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero crumb="Services" eyebrow="Support" title="Trial, integration and long-term support" />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <ul className="grid gap-4 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 70} className="rounded-xl border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
              <h2 className="font-display text-xl font-extrabold text-navy">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>
      <section className="border-t border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <h2 className="mb-8 font-display text-3xl font-extrabold text-navy">Sample trial to commissioning</h2>
          <WorkflowSteps />
          <Link href="/contact" className="mt-10 inline-flex h-12 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-cyan">
            Start a sample trial
          </Link>
        </div>
      </section>
    </>
  )
}
