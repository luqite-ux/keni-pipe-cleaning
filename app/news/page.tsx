import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { NEWS } from '@/lib/site'

export const metadata: Metadata = {
  title: 'News',
  description: 'Company milestones, patents and recognitions from KNG.',
}

export default function NewsPage() {
  return (
    <>
      <PageHero crumb="News" eyebrow="Company updates" title="Milestones, patents and recognitions" />
      <section className="mx-auto max-w-4xl px-4 py-16 lg:px-8">
        <ol className="relative flex flex-col gap-6 border-l-2 border-border pl-8">
          {NEWS.map((n, i) => (
            <Reveal as="li" key={n.title} delay={i * 60} className="relative rounded-xl border border-border bg-white p-6">
              <span className="absolute -left-[41px] top-7 h-4 w-4 rounded-full border-4 border-white bg-primary ring-1 ring-border" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-widest text-primary">{n.date}</p>
              <h2 className="mt-1 font-display text-xl font-extrabold text-navy">{n.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{n.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  )
}
