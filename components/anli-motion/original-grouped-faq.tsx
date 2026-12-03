'use client'

import type { ReactNode } from 'react'

export function GroupedFaqSection({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div data-anli-component="original-grouped-faq" className={className}>
      {children}
    </div>
  )
}
