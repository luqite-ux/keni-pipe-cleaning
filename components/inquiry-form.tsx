'use client'

import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Spinner } from '@/components/ui/spinner'
import { InquiryCaptchaField } from '@/components/inquiry-captcha-field'
import { trackConversionEvent } from '@/lib/analytics-events'

const field =
  'h-11 w-full rounded-md border border-input bg-white px-3 text-sm text-foreground outline-none transition-colors placeholder:text-slate-400 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/40'

export function InquiryForm({
  items = [],
  onSent,
  idPrefix,
  compact = false,
}: {
  items?: string[]
  onSent?: () => void
  idPrefix: string
  compact?: boolean
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [refreshKey, setRefreshKey] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setBusy(true)
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          machines: items,
          source_page: pathname || '/',
        }),
      })
      const payload = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) {
        setError(payload.error || 'Submission failed. Please verify the security code and retry.')
        setRefreshKey((k) => k + 1)
        return
      }
      trackConversionEvent('generate_lead', { source_page: pathname || '/' })
      form.reset()
      setRefreshKey((k) => k + 1)
      onSent?.()
      router.push('/thank-you')
    } catch {
      setError('Sorry, your request could not be sent. Please email info@kenipipecleaning.com instead.')
      setRefreshKey((k) => k + 1)
    } finally {
      setBusy(false)
    }
  }

  const id = (n: string) => `${idPrefix}-${n}`

  return (
    <form onSubmit={onSubmit} className="flex w-full min-w-0 flex-col gap-4" noValidate={false}>
      {items.length > 0 && (
        <p className="rounded-md border border-border bg-white p-3 text-sm text-foreground">
          <span className="font-semibold">Machines: </span>
          {items.join(', ')}
        </p>
      )}
      <div className={compact ? 'grid min-w-0 gap-4' : 'grid min-w-0 gap-4 sm:grid-cols-2'}>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={id('name')} className="text-sm font-medium">
            Name
          </label>
          <input id={id('name')} name="name" required autoComplete="name" className={field} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={id('company')} className="text-sm font-medium">
            Company
          </label>
          <input id={id('company')} name="company" autoComplete="organization" className={field} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={id('email')} className="text-sm font-medium">
            Email
          </label>
          <input id={id('email')} name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={id('phone')} className="text-sm font-medium">
            Phone
          </label>
          <input id={id('phone')} name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={id('message')} className="text-sm font-medium">
          Tube material, bore / OD, length, contamination
        </label>
        <textarea
          id={id('message')}
          name="message"
          required
          rows={compact ? 3 : 5}
          className={`${field} h-auto py-2`}
        />
      </div>
      <InquiryCaptchaField idPrefix={idPrefix} refreshKey={refreshKey} />
      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60"
      >
        {busy && <Spinner />}
        Send Request for Quotation
      </button>
    </form>
  )
}
