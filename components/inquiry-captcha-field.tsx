'use client'

import { useCallback, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { RefreshCw } from 'lucide-react'
import {
  createInquiryCaptchaScope,
  createLatestCaptchaRequestController,
} from '@/lib/inquiry-captcha-scope'
import { getLocaleFromPathname, UI_TEXT } from '@/lib/i18n'

type CaptchaResponse = {
  svg: string
  token: string
  expiresAt: number
}

type InquiryCaptchaFieldProps = {
  idPrefix: string
  tokenName?: string
  answerName?: string
  scopeName?: string
  refreshKey?: number
  className?: string
}

export function InquiryCaptchaField({
  idPrefix,
  tokenName = 'captchaToken',
  answerName = 'captchaAnswer',
  scopeName = 'captchaScope',
  refreshKey = 0,
  className = '',
}: InquiryCaptchaFieldProps) {
  const pathname = usePathname() || '/'
  const locale = getLocaleFromPathname(pathname)
  const t = UI_TEXT[locale]
  const [scope] = useState(() => createInquiryCaptchaScope())
  const [requests] = useState(() => createLatestCaptchaRequestController())
  const [challenge, setChallenge] = useState<CaptchaResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    const request = requests.begin()
    setLoading(true)
    setError('')
    setChallenge(null)
    try {
      const response = await fetch(`/api/captcha?scope=${encodeURIComponent(scope)}`, {
        cache: 'no-store',
        signal: request.signal,
      })
      if (!response.ok) throw new Error('captcha unavailable')
      const body = (await response.json()) as CaptchaResponse
      if (!body.svg || !body.token) throw new Error('invalid captcha response')
      if (!requests.isCurrent(request)) return
      setChallenge(body)
    } catch {
      if (!requests.isCurrent(request)) return
      setError(t.captchaError)
    } finally {
      if (requests.isCurrent(request)) setLoading(false)
    }
  }, [requests, scope, t.captchaError])

  useEffect(() => {
    void refresh()
    return () => requests.abortCurrent()
  }, [refresh, refreshKey, requests])

  const inputId = `${idPrefix}-${answerName}`

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={inputId} className="text-sm font-medium text-foreground">
        {t.captchaLabel}
      </label>
      <div className="flex w-full min-w-0 items-stretch gap-2">
        <div className="flex h-11 w-32 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-white sm:w-36">
          {challenge ? (
            // Fixed server-generated vector rendered cleanly as data URI image
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(challenge.svg)}`}
              alt={t.captchaAlt}
              width={160}
              height={56}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="px-2 text-center text-xs text-muted-foreground">
              {loading ? t.captchaLoading : t.captchaUnavailable}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={refresh}
          aria-label={t.captchaRefresh}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-white text-navy transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
        </button>
        <input type="hidden" name={scopeName} value={scope} />
        <input type="hidden" name={tokenName} value={challenge?.token ?? ''} />
        <input
          key={challenge?.token ?? refreshKey}
          id={inputId}
          name={answerName}
          type="text"
          required
          disabled={!challenge}
          size={4}
          minLength={4}
          maxLength={4}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          inputMode="text"
          placeholder={t.captchaPlaceholder}
          aria-describedby={error ? `${inputId}-error` : `${inputId}-hint`}
          className="h-11 w-full min-w-0 flex-1 rounded-md border border-input bg-white px-3 text-sm uppercase tracking-widest text-foreground outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-60"
        />
      </div>
      {error ? (
        <p id={`${inputId}-error`} role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      ) : (
        <p id={`${inputId}-hint`} className="text-xs text-muted-foreground">
          {t.captchaHint}
        </p>
      )}
    </div>
  )
}
