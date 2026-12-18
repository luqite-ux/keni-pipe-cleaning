'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { IMG } from '@/lib/site'
import { HeroMotionWrapper } from '@/components/anli-motion/original-hero-motion'

export type HeroOverride = {
  eyebrow?: string
  title?: string
  body?: string
  eyebrowStyle?: CSSProperties
  titleStyle?: CSSProperties
  bodyStyle?: CSSProperties
}

const SLIDES = [
  {
    image: IMG.banner1,
    alt: 'KNG-RB-120 reciprocating brush pipe inner-wall cleaning system',
    side: 'left' as const,
    tone: 'dark' as const,
    eyebrow: 'Inner-wall cleaning',
    title: 'Brush-clean bores from φ6 to φ120 mm',
    text: 'Physical brush abrasion replaces acid pickling on straight tube up to 60 m, with variable-frequency speed control.',
    cta: { href: '/products/kng-rb-120', label: 'Explore KNG-RB-120' },
  },
  {
    image: IMG.banner2,
    alt: 'KNG-GC polymer sponge-ball pipe degreasing and flushing system',
    side: 'right' as const,
    tone: 'dark' as const,
    eyebrow: 'GC sponge pigging',
    title: 'Degrease coiled pipe up to 800 m',
    text: 'Fluid-driven polymer sponge balls and phosphorus-free degreaser reverse automatically on pressure feedback.',
    cta: { href: '/products/kng-gc', label: 'Explore KNG-GC' },
  },
  {
    image: IMG.banner3,
    alt: 'KNWZ6-45 in-line stainless steel pipe outer-wall cleaning machine',
    side: 'left' as const,
    tone: 'dark' as const,
    eyebrow: 'Outer-wall cleaning',
    title: 'Chemical-free hot-water jet, built into your line',
    text: 'Pure hot water above 60 °C at over 2 MPa and a two-stage air knife leave stainless tube dry at Ra ≤ 1.6.',
    cta: { href: '/products/knwz6-45', label: 'Explore KNWZ6-45' },
  },
]

export function HeroCarousel({ heroOverride }: { heroOverride?: HeroOverride } = {}) {
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)

  const slides = SLIDES.map((s, idx) =>
    idx === 0 && heroOverride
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
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 6500)
    return () => clearInterval(t)
  }, [playing, i])

  const go = (n: number) => setI((n + SLIDES.length) % SLIDES.length)

  return (
    <HeroMotionWrapper>
      <section
        id="sec-hero"
        aria-roledescription="carousel"
        aria-label="Featured equipment"
        className="relative isolate overflow-hidden bg-navy"
      >
        <div className="relative sm:h-[38rem] lg:h-[44rem]">
          {slides.map((s, idx) => {
            const active = idx === i
            const isHeroFirst = idx === 0
            return (
              <div
                key={s.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${SLIDES.length}`}
                aria-hidden={!active}
                className={`transition-opacity duration-700 ease-in-out sm:absolute sm:inset-0 sm:duration-1000 ${
                  active ? 'relative flex flex-col opacity-100 sm:block' : 'hidden opacity-0 sm:pointer-events-none sm:block'
                }`}
              >
                <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden sm:absolute sm:inset-0 sm:aspect-auto sm:h-full">
                  <img
                    src={s.image}
                    alt={s.alt}
                    width={2400}
                    height={1000}
                    loading="eager"
                    fetchPriority={isHeroFirst ? 'high' : 'auto'}
                    className={`h-full w-full object-cover object-center brightness-[1.28] contrast-[1.06] saturate-[1.08] ${
                      s.side === 'left' ? 'sm:object-[70%_center]' : 'sm:object-[30%_center]'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 hidden sm:block ${
                      s.side === 'right'
                        ? 'bg-gradient-to-l from-[#14171A]/48 via-[#14171A]/15 to-transparent'
                        : 'bg-gradient-to-r from-[#14171A]/48 via-[#14171A]/15 to-transparent'
                    }`}
                  />
                </div>
                <div
                  className={`relative z-10 w-full px-5 pb-20 pt-6 sm:mx-auto sm:flex sm:h-full sm:max-w-[96rem] sm:items-center sm:bg-transparent sm:px-6 sm:py-0 lg:px-12 xl:px-16 bg-[#14171A]`}
                >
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
                        className="hq-typo text-balance font-display text-3xl font-extrabold leading-[1.08] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-6xl"
                      >
                        {s.title}
                      </h1>
                    ) : (
                      <p className="text-balance font-display text-3xl font-extrabold leading-[1.08] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-6xl">
                        {s.title}
                      </p>
                    )}
                    <p
                      style={isHeroFirst ? heroOverride?.bodyStyle : undefined}
                      data-hq-typo={isHeroFirst ? 'home.hero.body' : undefined}
                      className="hq-typo text-pretty text-sm leading-relaxed text-zinc-200 sm:text-lg"
                    >
                      {s.text}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Link
                        href={s.cta.href}
                        tabIndex={active ? 0 : -1}
                        className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-cyan sm:h-12 sm:px-6"
                      >
                        {s.cta.label}
                      </Link>
                      <Link
                        href="/contact"
                        tabIndex={active ? 0 : -1}
                        className="inline-flex h-11 items-center rounded-md border border-white/60 px-5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy sm:h-12 sm:px-6"
                      >
                        Request a sample trial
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
            <button type="button" onClick={() => go(i - 1)} aria-label="Previous slide" className="flex h-9 w-9 items-center justify-center rounded text-white transition-colors hover:bg-primary">
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} className="flex h-9 w-9 items-center justify-center rounded text-white transition-colors hover:bg-primary">
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            </button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Next slide" className="flex h-9 w-9 items-center justify-center rounded text-white transition-colors hover:bg-primary">
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex items-center gap-2 rounded-md bg-navy/85 px-3 py-3.5 backdrop-blur" role="tablist" aria-label="Choose slide">
            {SLIDES.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={idx === i}
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setI(idx)}
                className="relative h-1.5 w-10 overflow-hidden rounded-full bg-white/30"
              >
                <span
                  className={`absolute inset-y-0 left-0 bg-cyan ${idx === i ? (playing ? 'animate-[grow_6.5s_linear_forwards]' : 'w-full') : 'w-0'}`}
                  key={`${idx}-${i}-${playing}`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes grow{from{width:0}to{width:100%}}`}</style>
    </section>
    </HeroMotionWrapper>
  )
}
