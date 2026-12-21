import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { FaqBrowser } from '@/components/faq-browser'
import { buildLocaleAlternates, FAQ_CATEGORIES_ZH } from '@/lib/i18n'
import { buildFaqPageSchema, serializeJsonLd } from '@/lib/seo-schema'

export const metadata: Metadata = {
  title: '常见问题（FAQ）',
  description: '关于管材清洗设备选型、来料试洗验证、产线集成、产能交期及出厂质检的 26 项权威解答。',
  alternates: buildLocaleAlternates('/faq', 'zh'),
}

export default function ZhFaqPage() {
  const faqSchema = buildFaqPageSchema(
    FAQ_CATEGORIES_ZH.flatMap((c) => c.items.map((it) => ({ question: it.q, answer: it.a }))),
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />
      <PageHero
        locale="zh"
        crumb="常见问题"
        eyebrow="技术与合作解答"
        title="常见问题（FAQ）"
        text="汇总产品选型、起订量与报价、来料试洗、产能交期及出厂检验等 26 项高频技术与商务解答。"
      />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <FaqBrowser locale="zh" />
      </section>
    </>
  )
}
