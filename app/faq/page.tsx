import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { FaqBrowser } from '@/components/faq-browser'
import { FAQ_CATEGORIES } from '@/lib/site'
import { buildFaqPageSchema, serializeJsonLd } from '@/lib/seo-schema'
import { buildLocaleAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers on product selection, sample trials, cleaning performance, line integration, quality testing and ordering.',
  alternates: buildLocaleAlternates('/faq', 'en'),
}

export default function FaqPage() {
  const faqSchema = buildFaqPageSchema(
    FAQ_CATEGORIES.flatMap((c) => c.items.map((it) => ({ question: it.q, answer: it.a }))),
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />
      <PageHero crumb="FAQ" eyebrow="Questions" title="Frequently asked questions" text="Twenty-six verified technical, quotation, trial, lead-time and quality answers." />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <FaqBrowser />
      </section>
    </>
  )
}
