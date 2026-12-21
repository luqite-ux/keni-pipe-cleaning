'use client'

import { useEffect, useRef, useState } from 'react'
import { BAYS } from '@/lib/site'
import { BAYS_ZH, UI_TEXT, type Locale } from '@/lib/i18n'
import { FacilityScrollSection } from '@/components/anli-motion/original-scroll-motion'

export function FacilityChapters({ locale = 'en' }: { locale?: Locale } = {}) {
  const bays = locale === 'zh' ? BAYS_ZH : BAYS
  const t = UI_TEXT[locale]
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <FacilityScrollSection>
      <div id="sec-facility-gallery" className="grid gap-10 lg:grid-cols-2">
        <div className="relative hidden lg:block">
          <div className="sticky top-32 overflow-hidden rounded-xl border border-border bg-white">
            <div className="relative aspect-[4/3]">
              {bays.map((b, i) => (
                <img
                  key={b.title}
                  src={b.image}
                  alt={b.title}
                  width={1000}
                  height={750}
                  loading="eager"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
                />
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-border bg-white px-5 py-3">
              <p className="font-display text-sm font-bold text-navy">{bays[active].title}</p>
              <p className="text-xs font-semibold tabular-nums text-muted-foreground">{t.bayCounter(active + 1, bays.length)}</p>
            </div>
            <div className="h-1 bg-border">
              <div className="h-full bg-primary transition-[width] duration-500" style={{ width: `${((active + 1) / bays.length) * 100}%` }} />
            </div>
          </div>
        </div>

        <ol className="flex flex-col gap-5 lg:gap-8 lg:py-4">
          {bays.map((b, i) => (
            <li
              key={b.title}
              data-i={i}
              ref={(el) => {
                refs.current[i] = el
              }}
              className={`flex flex-col gap-3 rounded-xl border bg-white p-5 transition-all duration-500 lg:min-h-[10rem] ${i === active ? 'border-primary lg:translate-x-2' : 'border-border lg:opacity-60'}`}
            >
              <img src={b.image} alt={b.title} width={800} height={500} loading="eager" className="aspect-[16/10] w-full rounded-lg object-cover lg:hidden" />
              <p className="text-xs font-bold uppercase tracking-widest text-primary">{t.bayLabel(i + 1)}</p>
              <h3 className="font-display text-xl font-extrabold text-navy">{b.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{b.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </FacilityScrollSection>
  )
}
