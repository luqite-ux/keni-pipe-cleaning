'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { HeroMotionWrapper } from '@/components/anli-motion/original-hero-motion'
import { HERO_SLIDES_BY_LOCALE, localizePath, UI_TEXT, type Locale } from '@/lib/i18n'

export type HeroOverride = {
  eyebrow?: string
  title?: string
  body?: string
  eyebrowStyle?: CSSProperties
  titleStyle?: CSSProperties
  bodyStyle?: CSSProperties
}

export function HeroCarousel({
  heroOverride,
  locale = 'en',
}: {
  heroOverride?: HeroOverride
  locale?: Locale
} = {}) {
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)
  const baseSlides = HERO_SLIDES_BY_LOCALE[locale]
  const t = UI_TEXT[locale]

  const slides = baseSlides.map((s, idx) =>
    idx === 0 && heroOverride && locale === 'en'
      ? {
          ...s,
          eyebrow: heroOverride.eyebrow || s.eyebrow,
          title: heroOverride.title || s.title,
          text: heroOverride.body || s.text,
        }
      : s,
  )

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
  }, [])

  useEffect(() => {
    if (!playing) return
    const tmr = setInterval(() => setI((v) => (v + 1) % slides.length), 6500)
    return () => clearInterval(tmr)
  }, [playing, i, slides.length])

  const go = (n: number) => setI((n + slides.length) % slides.length)

  return (
    <HeroMotionWrapper>
      <section
        id="sec-hero"
        aria-roledescription="carousel"
        aria-label={locale === 'zh' ? '核心设备轮播展示' : 'Featured equipment'}
        className="relative isolate overflow-hidden bg-navy"
      >
        <div className="relative sm:h-[38rem] lg:h-[44rem]">
          {slides.map((s, idx) => {
            const active = idx === i
            const isHeroFirst = idx === 0
            return (
              <div
                key={s.cta.href}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} / ${slides.length}`}
                aria-hidden={!active}
                className={`transition-opacity duration-700 ease-in-out sm:absolute sm:inset-0 sm:duration-1000 ${
                  active ? 'relative flex flex-col opacity-100 sm:block' : 'hidden opacity-0 sm:pointer-events-none sm:block'
                }`}
              >
                <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden sm:absolute sm:inset-0 sm:aspect-auto sm:h-full">
                  <img
                    src={s.image}
                    alt={s.alt}
                    width={1920}
                    height={1080}
                    loading="eager"
                    fetchPriority={isHeroFirst ? 'high' : 'auto'}
                    className={`h-full w-full object-cover object-center brightness-[0.94] contrast-[1.04] ${
                      s.side === 'left' ? 'sm:object-[62%_center]' : 'sm:object-[38%_center]'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 hidden sm:block ${
                      s.side === 'right'
                        ? 'bg-gradient-to-l from-[#14171A]/85 via-[#14171A]/52 to-[#14171A]/15'
                        : 'bg-gradient-to-r from-[#14171A]/85 via-[#14171A]/52 to-[#14171A]/15'
                    }`}
                  />
                </div>
                <div className="relative z-10 w-full bg-[#14171A] px-5 pb-20 pt-6 sm:mx-auto sm:flex sm:h-full sm:max-w-[96rem] sm:items-center sm:bg-transparent sm:px-6 sm:py-0 lg:px-12 xl:px-16">
                  <div
                    className={`flex max-w-xl flex-col gap-4 sm:gap-5 ${s.side === 'right' ? 'sm:ml-auto sm:max-w-md lg:max-w-lg' : ''} ${active ? 'sm:animate-in sm:fade-in sm:slide-in-from-bottom-4 sm:duration-700' : ''}`}
                  >
                    <p
                      style={isHeroFirst ? heroOverride?.eyebrowStyle : undefined}
                      data-hq-typo={isHeroFirst ? 'home.hero.eyebrow' : undefined}
                      className="hq-typo text-xs font-bold uppercase tracking-[0.25em] text-cyan"
                    >
                      {s.eyebrow}
                    </p>
                    {isHeroFirst ? (
                      <h1
                        style={heroOverride?.titleStyle}
                        data-hq-typo="home.hero.title"
                        className="hq-typo text-balance font-display text-3xl font-extrabold leading-[1.12] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-6xl"
                      >
                        {s.title}
                      </h1>
                    ) : (
                      <p className="text-balance font-display text-3xl font-extrabold leading-[1.12] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-6xl">
                        {s.title}
                      </p>
                    )}
                    <p
                      style={isHeroFirst ? heroOverride?.bodyStyle : undefined}
                      data-hq-typo={isHeroFirst ? 'home.hero.body' : undefined}
                      className="hq-typo text-pretty text-sm leading-relaxed text-zinc-100 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] sm:text-lg"
                    >
                      {s.text}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Link
                        href={localizePath(s.cta.href, locale)}
                        tabIndex={active ? 0 : -1}
                        className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-cyan sm:h-12 sm:px-6"
                      >
                        {s.cta.label}
                      </Link>
                      <Link
                        href={localizePath('/contact', locale)}
                        tabIndex={active ? 0 : -1}
                        className="inline-flex h-11 items-center rounded-md border border-white/70 bg-navy/35 px-5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-navy sm:h-12 sm:px-6"
                      >
                        {s.secondaryCta}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10">
          <div className="mx-auto flex max-w-[96rem] items-center justify-between gap-4 px-5 pb-4 sm:px-6 sm:pb-5 lg:px-12 xl:px-16">
            <div className="flex items-center gap-2 rounded-md bg-navy/85 p-1.5 backdrop-blur">
              <button
                type="button"
                onClick={() => go(i - 1)}
                aria-label={t.prevSlide}
                className="flex h-9 w-9 items-center justify-center rounded text-white transition-colors hover:bg-primary"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? t.pauseSlideshow : t.playSlideshow}
                className="flex h-9 w-9 items-center justify-center rounded text-white transition-colors hover:bg-primary"
              >
                {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              </button>
              <button
                type="button"
                onClick={() => go(i + 1)}
                aria-label={t.nextSlide}
                className="flex h-9 w-9 items-center justify-center rounded text-white transition-colors hover:bg-primary"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-navy/85 px-3 py-3.5 backdrop-blur" role="tablist" aria-label={t.chooseSlide}>
              {slides.map((s, idx) => (
                <button
                  key={s.cta.href}
                  type="button"
                  role="tab"
                  aria-selected={idx === i}
                  aria-label={t.goToSlide(idx + 1)}
                  onClick={() => setI(idx)}
                  className="relative h-1.5 w-10 overflow-hidden rounded-full bg-white/30"
                >
                  {idx === i && (
                    <span
                      key={i}
                      className="absolute inset-0 origin-left bg-primary"
                      style={{ animation: playing ? 'keni-progress 6.5s linear forwards' : 'none' }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </HeroMotionWrapper>
  )
}
