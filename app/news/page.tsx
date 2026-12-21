import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Newspaper } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { getPublishedArticles } from '@/lib/data-backend'
import { buildLocaleAlternates } from '@/lib/i18n'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'News',
  description: 'Company news, engineering updates and industry articles from KNG Precision Pipe Cleaning.',
  alternates: buildLocaleAlternates('/news', 'en'),
}

export default async function NewsPage() {
  const articles = await getPublishedArticles('en')

  return (
    <>
      <PageHero crumb="News" eyebrow="Updates" title="News & Technical Briefings" />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        {articles.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-xl border border-border bg-white p-10 text-center">
            <Newspaper className="mx-auto h-10 w-10 text-primary" aria-hidden="true" />
            <h2 className="mt-4 font-display text-xl font-extrabold text-navy">No published articles yet</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Company news and technical updates will appear here once published via the management console. Meanwhile, explore our{' '}
              <Link href="/certifications" className="font-semibold text-primary hover:underline">
                certifications and patents
              </Link>{' '}
              or{' '}
              <Link href="/products" className="font-semibold text-primary hover:underline">
                cleaning equipment
              </Link>
              .
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((art, i) => (
              <Reveal key={art.slug} delay={i * 70} className="h-full">
                <Link
                  href={`/news/${art.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-white">
                    {art.featuredImage ? (
                      <img
                        src={art.featuredImage}
                        alt={art.title}
                        width={800}
                        height={500}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="grid h-full w-full place-items-center bg-white text-xs font-bold uppercase tracking-widest text-muted-foreground">
                        Technical Update
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-primary">
                      {art.publishedAt ? art.publishedAt.slice(0, 10) : 'Update'}
                    </p>
                    <h2 className="mt-2 line-clamp-2 font-display text-xl font-extrabold text-navy group-hover:text-primary">
                      {art.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{art.excerpt}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
                      Read article <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
