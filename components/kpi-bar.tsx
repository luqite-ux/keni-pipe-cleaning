'use client'

import { useEffect, useState } from 'react'
import { useInView } from '@/components/reveal'
import { KPIS_BY_LOCALE, type Locale } from '@/lib/i18n'
import { CounterMotionSection } from '@/components/anli-motion/original-counter-motion'

function CountUp({ to, active }: { to: number; active: boolean }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!active) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(to)
      return
    }
    let raf = 0
    const start = performance.now()
    const dur = 1600
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, to])
  return <>{n}</>
}

export function KpiBar({ locale = 'en' }: { locale?: Locale } = {}) {
  const { ref, seen } = useInView<HTMLDivElement>(0.3)
  const items = KPIS_BY_LOCALE[locale]
  return (
    <section id="sec-kpi-strip" aria-label={locale === 'zh' ? '核心实力指标' : 'Key figures'} className="bg-navy text-white">
      <CounterMotionSection>
        <div ref={ref} className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 md:grid-cols-5 lg:px-8">
          {items.map((k) => (
            <div key={k.label} className="relative flex flex-col gap-1 border-b border-white/10 px-2 py-6 md:border-b-0 md:border-l md:px-5 lg:px-6 md:first:border-l-0">
              <p className="whitespace-nowrap font-display text-2xl font-extrabold tabular-nums text-white sm:text-3xl lg:text-[2rem]">
                <span>{k.prefix}</span>
                <CountUp to={k.value} active={seen} />
                <span>{k.suffix}</span>
              </p>
              <p className="text-xs font-medium uppercase tracking-widest text-zinc-400">{k.label}</p>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-0.5 bg-primary transition-[width] duration-[1600ms] ease-out"
                style={{ width: seen ? '100%' : '0%' }}
              />
            </div>
          ))}
        </div>
      </CounterMotionSection>
    </section>
  )
}
