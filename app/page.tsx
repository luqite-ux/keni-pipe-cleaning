import Link from 'next/link'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import { HeroCarousel } from '@/components/hero-carousel'
import { KpiBar } from '@/components/kpi-bar'
import { TubeMatcher } from '@/components/tube-matcher'
import { ProductCard } from '@/components/product-card'
import { EngineeringBento } from '@/components/engineering-bento'
import { CertGrid } from '@/components/cert-grid'
import { FacilityChapters } from '@/components/facility-chapters'
import { WorkflowSteps } from '@/components/workflow-steps'
import { FaqBrowser } from '@/components/faq-browser'
import { InquiryForm } from '@/components/inquiry-form'
import { SectionHead } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ProductCardsMotion } from '@/components/anli-motion/original-cards-motion'
import { ScrollRevealSection } from '@/components/anli-motion/original-scroll-motion'
import { COMPANY, INDUSTRIES, PRODUCTS } from '@/lib/site'

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <KpiBar />

      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <SectionHead
          eyebrow="Tube cleaning matcher"
          title="Tell us your tube. We will match the machine."
          text="Choose the surface, form and diameter. The matcher lists KNG machines whose ranges cover your tube."
        />
        <TubeMatcher />
      </section>

      <section className="border-y border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHead className="mb-0" eyebrow="Featured equipment" title="Four series. Inner wall and outer wall." />
            <Link href="/products" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              All products <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ProductCardsMotion>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {PRODUCTS.map((p, i) => (
                <Reveal key={p.slug} delay={i * 90}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </ProductCardsMotion>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <SectionHead
          eyebrow="Engineering & manufacturing"
          title="Three core technologies, machined and tested in-house"
          text="From flexible shaft brushes to sponge pigging and cavitation, each process is built on our own CNC capacity and verified in our QC lab."
        />
        <EngineeringBento />
      </section>

      <section className="bg-navy text-white">
        <ScrollRevealSection>
          <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
            <SectionHead eyebrow="Industries" title="Built for tubing where cleanliness decides the outcome" className="[&_h2]:text-white [&_p]:text-slate-300" />
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {INDUSTRIES.map((n, i) => (
                <Reveal as="li" key={n.title} delay={i * 80} className="rounded-xl border border-white/15 bg-navy-2 p-6 transition-colors hover:border-cyan">
                  <h3 className="font-display text-lg font-extrabold">{n.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{n.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </ScrollRevealSection>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionHead className="mb-0" eyebrow="Compliance & patents" title="Seven qualifications, each one on record" />
          <Link href="/certifications" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            Certification page <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <CertGrid compact />
      </section>

      <section className="border-y border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
          <SectionHead eyebrow="Inside the plant" title="Seven bays across 600 m² in Zhenhai, Ningbo" text="Scroll through the real workshop where each KNG machine is machined, assembled and tested." />
          <FacilityChapters />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <SectionHead eyebrow="Process" title="From sample trial to commissioning" />
        <WorkflowSteps />
      </section>

      <section className="border-t border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHead className="mb-0" eyebrow="FAQ" title="Answers before you ask" />
            <Link href="/faq" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              Full FAQ <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <FaqBrowser limit={2} />
        </div>
      </section>

      <section className="bg-navy">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col gap-5 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan">Request for quotation</p>
            <h2 className="text-balance font-display text-3xl font-extrabold sm:text-4xl">Send your samples and specifications</h2>
            <p className="leading-relaxed text-slate-300">
              Our engineers reply with a machine recommendation and trial plan. Prefer to talk? Call or email us directly.
            </p>
            <a href={`tel:${COMPANY.mobiles[0].replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-cyan">
              <Phone className="h-5 w-5 text-cyan" aria-hidden="true" /> {COMPANY.mobiles.join(' / ')}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 hover:text-cyan">
              <Mail className="h-5 w-5 text-cyan" aria-hidden="true" /> {COMPANY.email}
            </a>
          </div>
          <div className="min-w-0 rounded-xl border border-border bg-white p-5 text-foreground sm:p-6">
            <InquiryForm idPrefix="home" compact />
          </div>
        </div>
      </section>
    </>
  )
}
