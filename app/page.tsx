import Link from 'next/link'
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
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
import { COMPANY, INDUSTRIES } from '@/lib/site'
import { getBackendProducts, getTenantSiteData } from '@/lib/data-backend'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'
import { findModule, readText, typoStyle } from '@/lib/site-content/display'
import { buildLocaleAlternates } from '@/lib/i18n'

export const revalidate = 60

export async function generateMetadata() {
  const base = await siteContentMetadata('/', 'en')
  return {
    ...base,
    alternates: buildLocaleAlternates('/', 'en'),
  }
}

export default async function HomePage() {
  const [products, tenant, snapshot] = await Promise.all([
    getBackendProducts('en'),
    getTenantSiteData('en'),
    getSiteContent('en'),
  ])
  const heroMod = findModule(snapshot, '/', 'hero')
  const featuredMod = findModule(snapshot, '/', 'families')
  const featuredHeading = readText(featuredMod, 'heading', 'en', 'Four series. Inner wall and outer wall.')
  const featuredDesc = readText(
    featuredMod,
    'description',
    'en',
    'Core inner-wall brush cleaning, sponge pigging and outer-wall hot-water jet equipment for seamless and welded metal tubing.',
  )
  const featuredStyle = typoStyle(featuredMod?.styles, 'heading')
  const featuredDescStyle = typoStyle(featuredMod?.styles, 'description')

  return (
    <>
      <HeroCarousel
        heroOverride={{
          eyebrow: readText(heroMod, 'eyebrow', 'en', 'Inner-wall cleaning'),
          title: readText(heroMod, 'title', 'en', 'Brush-clean bores from φ6 to φ120 mm'),
          body: readText(
            heroMod,
            'body',
            'en',
            'Physical brush abrasion replaces acid pickling on straight tube up to 60 m, with variable-frequency speed control.',
          ),
          eyebrowStyle: typoStyle(heroMod?.styles, 'eyebrow'),
          titleStyle: typoStyle(heroMod?.styles, 'title'),
          bodyStyle: typoStyle(heroMod?.styles, 'body'),
        }}
      />
      <KpiBar />

      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <SectionHead
          eyebrow="Tube cleaning matcher"
          title="Tell us your tube. We will match the machine."
          text="Choose the surface, form and diameter. The matcher lists KNG machines whose ranges cover your tube."
        />
        <TubeMatcher products={products} />
      </section>

      <section id="sec-featured-systems" className="border-y border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHead
              className="mb-0"
              eyebrow="Featured equipment"
              title={featuredHeading}
              text={featuredDesc}
              headingStyle={featuredStyle}
              textStyle={featuredDescStyle}
              typoPrefix="home.families"
            />
            <Link href="/products" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              All products <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ProductCardsMotion>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {products.map((p, i) => (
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

      <section id="sec-applications" className="bg-navy text-white">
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

      <section id="sec-featured-systems" className="border-y border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
          <SectionHead eyebrow="Inside the plant" title="Five bays across 600 m² in Zhenhai, Ningbo" text="Scroll through the real workshop where each KNG machine is machined, assembled and tested." />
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
        <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-4 py-20 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col justify-between gap-7 text-white">
            <div className="flex flex-col gap-4">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan">Request for quotation</p>
              <h2 className="text-balance font-display text-3xl font-extrabold sm:text-4xl">Send your samples and specifications</h2>
              <p className="leading-relaxed text-slate-300">
                Our engineering team evaluates your tube geometry and residue profile, recommends a matching KNG machine, and outlines a sample trial wash plan.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan">What to include for a fast quote</p>
              <ul className="mt-3.5 grid gap-2.5 text-sm text-slate-200 sm:grid-cols-2">
                {[
                  'Tube alloy & surface (inner / outer wall)',
                  'Bore ID / OD & length (straight or coiled)',
                  'Oil, drawing residue & cleanliness target',
                  'Whether sample tubes are ready for trial wash',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { val: '1 Set', label: 'Minimum order' },
                { val: '30–45 d', label: 'Standalone build' },
                { val: '0.7–1.0 MPa', label: 'Factory pressure test' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-3">
                  <p className="font-display text-lg font-extrabold text-white sm:text-xl">{stat.val}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 pt-5 text-sm text-slate-200">
              <a href={`tel:${COMPANY.mobiles[0].replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-cyan">
                <Phone className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <span>{COMPANY.mobiles.join(' / ')} · Landline {COMPANY.landline}</span>
              </a>
              <a href={`mailto:${tenant.contactEmail}`} className="flex items-center gap-3 hover:text-cyan">
                <Mail className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <span>{tenant.contactEmail}</span>
              </a>
              <p className="flex items-start gap-3 text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <span>{COMPANY.address}</span>
              </p>
            </div>
          </div>
          <div className="min-w-0 rounded-xl border border-border bg-white p-5 text-foreground sm:p-6">
            <InquiryForm idPrefix="home" compact />
          </div>
        </div>
      </section>
    </>
  )
}
