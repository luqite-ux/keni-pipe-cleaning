'use client'

import { useState } from 'react'
import { FAQ_CATEGORIES } from '@/lib/site'
import { FAQ_CATEGORIES_ZH, type Locale } from '@/lib/i18n'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { GroupedFaqSection } from '@/components/anli-motion/original-grouped-faq'

export function FaqBrowser({ limit, locale = 'en' }: { limit?: number; locale?: Locale }) {
  const categories = locale === 'zh' ? FAQ_CATEGORIES_ZH : FAQ_CATEGORIES
  const [cat, setCat] = useState(categories[0].id)
  const current = categories.find((c) => c.id === cat) ?? categories[0]
  const items = limit ? current.items.slice(0, limit) : current.items

  return (
    <GroupedFaqSection>
      <div id="sec-grouped-faq" className="grid gap-8 lg:grid-cols-[16rem_1fr]">
        <div role="tablist" aria-label={locale === 'zh' ? '常见问题分类' : 'FAQ categories'} className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={c.id === cat}
              onClick={() => setCat(c.id)}
              className={`shrink-0 rounded-md border px-4 py-2.5 text-left text-sm font-semibold transition-colors ${c.id === cat ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-white text-navy hover:border-primary'}`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <Accordion type="single" collapsible key={`${locale}-${cat}`} className="rounded-xl border border-border bg-white px-5">
          {items.map((it, i) => (
            <AccordionItem key={it.q} value={`i-${i}`}>
              <AccordionTrigger className="text-left text-base font-semibold text-navy hover:text-primary hover:no-underline">{it.q}</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{it.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </GroupedFaqSection>
  )
}
