import type { CSSProperties } from 'react'
import Link from 'next/link'
import { localizePath, UI_TEXT, type Locale } from '@/lib/i18n'

export function PageHero({
  eyebrow,
  title,
  text,
  crumb,
  locale = 'en',
}: {
  eyebrow: string
  title: string
  text?: string
  crumb: string
  locale?: Locale
}) {
  const t = UI_TEXT[locale]
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="blueprint-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 lg:px-8 lg:py-20">
        <nav aria-label={locale === 'zh' ? '面包屑导航' : 'Breadcrumb'} className="mb-5 text-xs text-slate-300">
          <Link href={localizePath('/', locale)} className="hover:text-cyan">
            {t.home}
          </Link>
          <span className="mx-2">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan">{eyebrow}</p>
        <h1 className="max-w-3xl text-balance font-display text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-slate-300">{text}</p>}
      </div>
    </section>
  )
}

export function SectionHead({
  eyebrow,
  title,
  text,
  className = '',
  eyebrowStyle,
  headingStyle,
  textStyle,
  typoPrefix,
}: {
  eyebrow: string
  title: string
  text?: string
  className?: string
  eyebrowStyle?: CSSProperties
  headingStyle?: CSSProperties
  textStyle?: CSSProperties
  typoPrefix?: string
}) {
  return (
    <div className={`mb-10 flex max-w-2xl flex-col gap-3 ${className}`}>
      <p style={eyebrowStyle} className="hq-typo text-xs font-bold uppercase tracking-[0.25em] text-primary">
        {eyebrow}
      </p>
      <h2
        style={headingStyle}
        data-hq-typo={typoPrefix ? `${typoPrefix}.heading` : undefined}
        className="hq-typo text-balance font-display text-3xl font-extrabold text-navy sm:text-4xl"
      >
        {title}
      </h2>
      {text && (
        <p
          style={textStyle}
          data-hq-typo={typoPrefix ? `${typoPrefix}.description` : undefined}
          className="hq-typo text-pretty leading-relaxed text-muted-foreground"
        >
          {text}
        </p>
      )}
    </div>
  )
}
