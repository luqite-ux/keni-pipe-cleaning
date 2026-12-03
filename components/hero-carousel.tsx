'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { IMG } from '@/lib/site'
import { HeroMotionWrapper } from '@/components/anli-motion/original-hero-motion'

const SLIDES = [
  {
    image: IMG.banner1,
    side: 'left' as const,
    tone: 'dark' as const,
    eyebrow: 'Inner-wall cleaning',
    title: 'Brush-clean bores from φ6 to φ120 mm',
    text: 'Physical brush abrasion replaces acid pickling on straight tube up to 60 m, with variable-frequency speed control.',
    cta: { href: '/products/kng-rb-120', label: 'Explore KNG-RB-120' },
  },
  {
    image: IMG.banner2,
    side: 'right' as const,
    tone: 'light' as const,
    eyebrow: 'GC sponge pigging',
    title: 'Degrease coiled pipe up to 800 m',
    text: 'Fluid-driven polymer sponge balls and phosphorus-free degreaser reverse automatically on pressure feedback.',
    cta: { href: '/products/kng-gc', label: 'Explore KNG-GC' },
  },
  {
    image: IMG.banner3,
    side: 'left' as const,
    tone: 'dark' as const,
    eyebrow: 'Outer-wall cleaning',
    title: 'Chemical-free hot-water jet, built into your line',
    text: 'Pure hot water above 60 °C at over 2 MPa and a two-stage air knife leave stainless tube dry at Ra ≤ 1.6.',
    cta: { href: '/products/knwz6-45', label: 'Explore KNWZ6-45' },
  },
]

export function HeroCarousel() {
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)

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
        aria-roledescription="carousel"
        aria-label="Featured equipment"
        className="relative isolate overflow-hidden bg-navy"
      >
        <div className="relative h-[34rem] sm:h-[38rem] lg:h-[44rem]">
          {SLIDES.map((s, idx) => {
            const active = idx === i
            const light = s.tone === 'light'
            return (
              <div
                key={s.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${SLIDES.length}`}
                aria-hidden={!active}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${active ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
              >
                <img
                  src={s.image}
                  alt=""
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[7000ms] ease-out ${s.side === 'left' ? 'object-[75%_center]' : 'object-[25%_center]'} ${active ? 'scale-105' : 'scale-100'}`}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 ${
                    light
                      ? 'bg-gradient-to-l from-white/95 via-white/80 to-transparent'
                      : s.side === 'left' && idx === 0
                        ? 'bg-gradient-to-r from-[#0B1F33] via-[#0B1F33]/80 to-transparent'
                        : 'bg-gradient-to-r from-[#1c232b] via-[#1c232b]/80 to-transparent'
                  }`}
                />
              <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 lg:px-8">
                <div
                  className={`flex max-w-xl flex-col gap-5 ${s.side === 'right' ? 'ml-auto sm:max-w-md lg:max-w-lg' : ''} ${active ? 'animate-in fade-in slide-in-from-bottom-4 duration-700' : ''}`}
                >
                  <p className={`text-xs font-bold uppercase tracking-[0.25em] ${light ? 'text-primary' : 'text-cyan'}`}>{s.eyebrow}</p>
                  <h1 className={`text-balance font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl ${light ? 'text-navy' : 'text-white'}`}>
                    {s.title}
                  </h1>
                  <p className={`text-pretty text-base leading-relaxed sm:text-lg ${light ? 'text-navy/80' : 'text-slate-200'}`}>{s.text}</p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={s.cta.href}
                      tabIndex={active ? 0 : -1}
                      className="inline-flex h-12 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-cyan"
                    >
                      {s.cta.label}
                    </Link>
                    <Link
                      href="/contact"
                      tabIndex={active ? 0 : -1}
                      className={`inline-flex h-12 items-center rounded-md border px-6 text-sm font-semibold transition-colors ${light ? 'border-navy text-navy hover:bg-navy hover:text-white' : 'border-white/60 text-white hover:bg-white hover:text-navy'}`}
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
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 pb-5 lg:px-8">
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
