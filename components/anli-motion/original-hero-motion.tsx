'use client'

import type { ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'

export function HeroMotionWrapper({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <div
      ref={ref}
      data-anli-component="original-hero-motion"
      data-motion-state={entered ? 'shown' : 'hidden'}
      className={className}
    >
      {children}
    </div>
  )
}
