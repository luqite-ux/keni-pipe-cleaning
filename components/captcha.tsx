'use client'

import { useCallback, useEffect, useId, useState } from 'react'
import { RefreshCw } from 'lucide-react'

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

function makeCode() {
  return Array.from({ length: 4 }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join('')
}

export function Captcha({ onValidChange }: { onValidChange: (valid: boolean) => void }) {
  const id = useId()
  const [code, setCode] = useState('')
  const [value, setValue] = useState('')

  const refresh = useCallback(() => {
    setCode(makeCode())
    setValue('')
    onValidChange(false)
  }, [onValidChange])

  useEffect(() => {
    refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        Security check
      </label>
      <div className="flex w-full min-w-0 items-stretch gap-2">
        <div
          role="img"
          aria-label={`Challenge image showing the characters ${code.split('').join(' ')}`}
          className="relative flex h-11 w-24 shrink-0 select-none items-center justify-center overflow-hidden rounded-md border border-border bg-white sm:w-28"
        >
          <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
            <line x1="0" y1="12" x2="112" y2="32" stroke="#0284C7" strokeOpacity="0.35" />
            <line x1="0" y1="34" x2="112" y2="8" stroke="#0B1F33" strokeOpacity="0.25" />
            <line x1="20" y1="0" x2="60" y2="44" stroke="#0095D9" strokeOpacity="0.3" />
          </svg>
          <span className="relative flex gap-1 font-display text-xl font-extrabold tracking-widest text-navy">
            {code.split('').map((c, i) => (
              <span
                key={i}
                style={{ transform: `rotate(${(i % 2 ? 1 : -1) * (6 + i * 3)}deg) translateY(${i % 2 ? 2 : -2}px)` }}
              >
                {c}
              </span>
            ))}
          </span>
        </div>
        <button
          type="button"
          onClick={refresh}
          aria-label="Refresh security characters"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-white text-navy transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
        </button>
        <input
          id={id}
          value={value}
          onChange={(e) => {
            const v = e.target.value.toUpperCase().slice(0, 4)
            setValue(v)
            onValidChange(v === code)
          }}
          inputMode="text"
          autoComplete="off"
          size={4}
          maxLength={4}
          placeholder="4 chars"
          aria-describedby={`${id}-hint`}
          className="h-11 w-full min-w-0 flex-1 rounded-md border border-input bg-white px-3 text-sm uppercase tracking-widest outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/40"
        />
      </div>
      <p id={`${id}-hint`} className="text-xs text-muted-foreground">
        Type the four characters shown in the box.
      </p>
    </div>
  )
}
