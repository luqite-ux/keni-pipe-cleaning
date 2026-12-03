import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { FaqBrowser } from '@/components/faq-browser'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers on product selection, sample trials, cleaning performance, line integration, quality testing and ordering.',
}

export default function FaqPage() {
  return (
    <>
      <PageHero crumb="FAQ" eyebrow="Questions" title="Frequently asked questions" text="Twenty-six verified technical, quotation, trial, lead-time and quality answers." />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <FaqBrowser />
      </section>
    </>
  )
}
