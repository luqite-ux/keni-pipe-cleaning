import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { WorkflowSteps } from '@/components/workflow-steps'
import { INDUSTRIES } from '@/lib/site'
import { getBackendProducts } from '@/lib/data-backend'
import { buildLocaleAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Solutions',
  description: 'Pipe cleaning solutions for semiconductor, aerospace, hydraulic and corrosion-resistant alloy tubing.',
  alternates: buildLocaleAlternates('/solutions', 'en'),
}

const SCENARIOS = [
  { title: 'Bright annealing preparation', text: 'Titanium, zirconium-based and nickel-based alloy tubes are degreased twice, rinsed and hot-air dried on one KNN6-35 before the annealing furnace.', slug: 'knn6-35' },
  { title: 'Long straight tube without acid pickling', text: 'Tubes from 6 m to 60 m are brushed along the full bore on a KNG-RB-120 with VFD speed control.', slug: 'kng-rb-120' },
  { title: 'Coiled pipe, 100 to 800 m', text: 'GC sponge pigging with 70–75 °C phosphorus-free degreaser cleans continuous coils end to end.', slug: 'kng-gc' },
  { title: 'In-line outer-wall wash and dry', text: 'A KNWZ6-45 installed after drawing or finishing washes with pure hot water and dries with a two-stage air knife.', slug: 'knwz6-45' },
]

export const revalidate = 60

export default async function SolutionsPage() {
  const products = await getBackendProducts('en')
  const getProduct = (slug: string) => products.find((p) => p.slug === slug)
  return (
    <>
      <PageHero crumb="Solutions" eyebrow="Applications" title="Cleaning solutions by industry and process" text="Application configurations derived from verified equipment performance across semiconductor, aerospace, hydraulic, and specialty alloy tubing." />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <h2 className="mb-8 font-display text-3xl font-extrabold text-navy">Target industries</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {INDUSTRIES.map((n, i) => (
            <Reveal as="li" key={n.title} delay={i * 70} className="rounded-xl border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
              <h3 className="font-display text-xl font-extrabold text-navy">{n.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{n.text}</p>
              <p className="mt-4 flex flex-wrap gap-2 text-sm">
                {n.products.map((s) => (
                  <Link key={s} href={`/products/${s}`} className="rounded border border-border px-2.5 py-1 font-semibold text-primary hover:border-primary">
                    {getProduct(s)?.code}
                  </Link>
                ))}
              </p>
            </Reveal>
          ))}
        </ul>
      </section>
      <section className="border-y border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <h2 className="mb-8 font-display text-3xl font-extrabold text-navy">Application scenarios</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {SCENARIOS.map((s, i) => (
              <Reveal key={s.title} delay={i * 70} className="flex flex-col gap-2 rounded-xl border border-border bg-white p-6">
                <h3 className="font-display text-lg font-extrabold text-navy">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                <Link href={`/products/${s.slug}`} className="text-sm font-semibold text-primary hover:underline">
                  {getProduct(s.slug)?.code} specifications
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <h2 className="mb-8 font-display text-3xl font-extrabold text-navy">How a project runs</h2>
        <WorkflowSteps />
      </section>
    </>
  )
}
