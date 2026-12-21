import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { CertGrid } from '@/components/cert-grid'
import { buildLocaleAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Certifications & Patents',
  description: 'National High-Tech Enterprise, ISO 9001:2015, GB/T 29490 IP management, AAA credit honors, KNG trademark and 15 granted patents.',
  alternates: buildLocaleAlternates('/certifications', 'en'),
}

export default function CertificationsPage() {
  return (
    <>
      <PageHero crumb="Certifications" eyebrow="Compliance & intellectual property" title="Seven qualifications, each shown on its own card" text="Select a card to inspect its certificate number, validity and scope." />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <CertGrid />
      </section>
    </>
  )
}
