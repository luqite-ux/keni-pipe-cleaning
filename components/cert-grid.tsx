'use client'

import { useState } from 'react'
import { Award, BadgeCheck, Building2, FlaskConical, Landmark, ScrollText, ShieldCheck, ArrowRight } from 'lucide-react'
import { CERTS } from '@/lib/site'
import { CERTS_ZH, UI_TEXT, type Locale } from '@/lib/i18n'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Reveal } from '@/components/reveal'
import { CertificateRailSection } from '@/components/anli-motion/original-certificate-motion'

const ICONS = [Award, ShieldCheck, ScrollText, FlaskConical, Building2, Landmark, BadgeCheck]

type DisplayCert = {
  id: string
  title: string
  short: string
  number: string
  validity: string
  scope: string
  detail: string
  group: string
}

export function CertGrid({ compact = false, locale = 'en' }: { compact?: boolean; locale?: Locale }) {
  const certs: DisplayCert[] = locale === 'zh' ? CERTS_ZH : CERTS
  const t = UI_TEXT[locale]
  const [active, setActive] = useState<DisplayCert | null>(null)

  return (
    <CertificateRailSection>
      <ul id="sec-certifications" className={`grid gap-4 sm:grid-cols-2 ${compact ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
        {certs.map((c, i) => {
          const Icon = ICONS[i % ICONS.length]
          return (
            <Reveal as="li" key={c.id} delay={(i % 4) * 70}>
              <button
                type="button"
                onClick={() => setActive(c)}
                aria-haspopup="dialog"
                className="group flex h-full w-full flex-col gap-3 rounded-xl border border-border bg-white p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_20px_40px_-24px_rgba(217,50,11,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-white transition-colors group-hover:bg-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">{c.group}</span>
                </div>
                <h3 className="font-display text-lg font-extrabold leading-snug text-navy">{c.title}</h3>
                <p className="text-sm text-muted-foreground">{c.short}</p>
                <dl className="mt-auto flex flex-col gap-1 border-t border-border pt-3 text-xs">
                  <div className="flex gap-2">
                    <dt className="shrink-0 font-semibold text-navy">{t.certNo}</dt>
                    <dd className="break-all text-muted-foreground">{c.number}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="shrink-0 font-semibold text-navy">{t.certTerm}</dt>
                    <dd className="text-muted-foreground">{c.validity}</dd>
                  </div>
                </dl>
                <span className="flex items-center gap-1 text-sm font-semibold text-primary">
                  {t.inspectDetails} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </button>
            </Reveal>
          )
        })}
      </ul>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="bg-white sm:max-w-lg">
          {active && (
            <>
              <DialogHeader>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">{active.group}</p>
                <DialogTitle className="font-display text-2xl font-extrabold text-navy">{active.title}</DialogTitle>
                <DialogDescription>{active.short}</DialogDescription>
              </DialogHeader>
              <dl className="grid gap-3 text-sm">
                {[
                  [t.certRecordNo, active.number],
                  [t.certValidity, active.validity],
                  [t.certScope, active.scope],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-md border border-border p-3">
                    <dt className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{k}</dt>
                    <dd className="mt-1 font-medium text-navy">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm leading-relaxed text-muted-foreground">{active.detail}</p>
              <p className="text-xs text-muted-foreground">{t.certOriginalNote}</p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </CertificateRailSection>
  )
}
