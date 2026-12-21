'use client'

import { useInView } from '@/components/reveal'
import { WORKFLOW } from '@/lib/site'
import { WORKFLOW_ZH, type Locale } from '@/lib/i18n'
import { ProcessScrollSection } from '@/components/anli-motion/original-scroll-motion'

export function WorkflowSteps({ locale = 'en' }: { locale?: Locale } = {}) {
  const { ref, seen } = useInView<HTMLOListElement>(0.25)
  const steps = locale === 'zh' ? WORKFLOW_ZH : WORKFLOW
  return (
    <ProcessScrollSection>
      <ol id="sec-cooperation-process" ref={ref} className="relative grid gap-6 md:grid-cols-4">
        <span aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-0.5 bg-border md:block">
          <span className="block h-full bg-primary transition-[width] duration-[2000ms] ease-out" style={{ width: seen ? '100%' : '0%' }} />
        </span>
        {steps.map((s, i) => (
          <li
            key={s.title}
            className={`reveal relative flex flex-col gap-3 rounded-xl border border-border bg-white p-5 ${seen ? 'is-in' : ''}`}
            style={{ ['--reveal-delay' as string]: `${i * 220}ms` }}
          >
            <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-white font-display text-lg font-extrabold text-primary">
              {i + 1}
            </span>
            <h3 className="font-display text-lg font-extrabold text-navy">{s.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
    </ProcessScrollSection>
  )
}
