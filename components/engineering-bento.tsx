import Link from 'next/link'
import { ArrowRight, Cog, Droplets, FlaskConical } from 'lucide-react'
import { IMG, LAB, MACHINING } from '@/lib/site'
import { LAB_ZH, localizePath, MACHINING_ZH, PROCESSES_ZH, UI_TEXT, type Locale } from '@/lib/i18n'
import { Reveal } from '@/components/reveal'
import { WhyUsBentoSection } from '@/components/anli-motion/original-why-us-bento'

const card =
  'group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_20px_40px_-24px_rgba(217,50,11,0.35)]'

const PROCESSES_EN = [
  {
    code: 'FSB',
    title: 'Flexible Shaft Brush',
    image: IMG.rb120,
    alt: 'KNG-RB-120 high-speed reciprocating flexible shaft brush pipe inner-wall cleaning system',
    text: 'A reciprocating brush on a flexible shaft abrades residue from the bore, replacing acid pickling on tube from φ6 to φ120 mm and up to 60 m long.',
    href: '/products/kng-rb-120',
    cta: 'See KNG-RB-120',
  },
  {
    code: 'GC · PIG',
    title: 'Sponge Pigging',
    image: IMG.gc,
    alt: 'KNG-GC polymer sponge-ball degreasing and flushing system for straight and coiled pipe',
    text: 'Porous polymer balls driven by hot degreaser scrub straight and 800 m coiled pipe, reversing automatically on pressure feedback.',
    href: '/products/kng-gc',
    cta: 'See KNG-GC',
  },
  {
    code: 'HC',
    title: 'Hydrodynamic Cavitation',
    image: IMG.knwz,
    alt: 'KNWZ6-45 high-pressure hot-water hydrodynamic cavitation outer-wall pipe cleaning machine',
    text: 'Cavitation-assisted cleaning loosens films that conventional flushing leaves behind, supporting the high-pressure hot-water outer-wall process.',
    href: '/products/knwz6-45',
    cta: 'See KNWZ6-45',
  },
]

export function EngineeringBento({ locale = 'en' }: { locale?: Locale } = {}) {
  const processes = locale === 'zh' ? PROCESSES_ZH : PROCESSES_EN
  const machining = locale === 'zh' ? MACHINING_ZH : MACHINING
  const lab = locale === 'zh' ? LAB_ZH : LAB
  const t = UI_TEXT[locale]

  return (
    <WhyUsBentoSection>
      <div id="sec-why-us-bento" className="flex flex-col gap-6">
        <div className="grid gap-6 md:grid-cols-3">
          {processes.map((proc, idx) => (
            <Reveal key={proc.code} delay={idx * 80} className={card}>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                <img
                  src={proc.image}
                  alt={proc.alt}
                  width={960}
                  height={600}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" aria-hidden="true" />
                <span className="absolute bottom-3.5 left-4 rounded bg-primary px-2.5 py-1 text-xs font-bold uppercase tracking-widest text-white">
                  {proc.code}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-6">
                <h3 className="font-display text-xl font-extrabold text-navy">{proc.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{proc.text}</p>
                <Link
                  href={localizePath(proc.href, locale)}
                  className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-primary hover:underline"
                >
                  {proc.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-12">
          <Reveal className={`${card} md:col-span-5`}>
            <div className="flex flex-1 flex-col gap-4 p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-border text-primary">
                <Cog className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-extrabold text-navy">{t.cncCapacityTitle}</h3>
              <ul className="flex flex-col gap-1.5 text-sm">
                {machining.map(([n, q]) => (
                  <li key={n} className="flex justify-between gap-3 border-b border-border pb-1.5 last:border-0">
                    <span className="text-muted-foreground">{n}</span>
                    <span className="shrink-0 font-bold text-navy">{locale === 'zh' ? q : `×${q}`}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100} className={`${card} md:col-span-7`}>
            <div className="grid h-full gap-0 sm:grid-cols-[1fr_1.25fr]">
              <img
                src={IMG.assembly}
                alt={locale === 'zh' ? '整机装配调试车间与电控组件' : 'Assembly bay with control cabinets, tanks and packed components'}
                width={800}
                height={600}
                loading="lazy"
                className="h-52 w-full object-cover sm:h-full"
              />
              <div className="flex flex-col gap-3 p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-border text-primary">
                  <FlaskConical className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-extrabold text-navy">{t.qcLabTitle}</h3>
                <ul className="grid grid-cols-1 gap-x-4 gap-y-1.5 text-sm sm:grid-cols-2">
                  {lab.map(([m, d]) => (
                    <li key={m}>
                      <span className="font-bold text-navy">{m}</span>{' '}
                      <span className="text-muted-foreground">{d}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-auto flex items-center gap-2 pt-2 text-xs text-muted-foreground">
                  <Droplets className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {t.qcLabFootnote}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </WhyUsBentoSection>
  )
}
