'use client'

import { Suspense, useState } from 'react'
import { useSearchParams } from 'next/navigation'

function LoginForm() {
  const params = useSearchParams()
  const [pending, setPending] = useState(false)
  const reason = params.get('reason')
  const error = params.get('error')

  return (
    <div className="flex min-h-screen items-center justify-center bg-white p-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-white p-8 shadow-lg">
        <div className="mb-6 text-center">
          <h1 className="font-display text-2xl font-extrabold text-navy">KNG Admin Console</h1>
          <p className="mt-2 text-sm text-muted-foreground">Ningbo Keni Pipe Cleaning Technology Co., Ltd.</p>
          <p className="mt-1 text-xs text-muted-foreground">Sign in once to manage products, news, inquiries and settings.</p>
        </div>

        {reason === 'unauthorized' && (
          <p className="mb-4 rounded-md border border-amber-300 bg-white px-3 py-2 text-sm text-amber-800">
            Please sign in before accessing the management portal.
          </p>
        )}

        <form
          action="/api/auth/login"
          method="post"
          className="space-y-4"
          onSubmit={() => setPending(true)}
        >
          {error && (
            <p className="rounded-md border border-destructive/40 bg-white px-3 py-2 text-sm text-destructive">{error}</p>
          )}
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-semibold text-navy">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="w-full rounded-lg border border-input bg-white px-3 py-2 text-sm text-navy outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-semibold text-navy">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="w-full rounded-lg border border-input bg-white px-3 py-2 text-sm text-navy outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
            />
          </div>
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cyan disabled:opacity-60"
          >
            {pending ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-white text-muted-foreground">Loading...</div>}>
      <LoginForm />
    </Suspense>
  )
}
