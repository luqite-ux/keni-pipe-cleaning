'use client'

import type { ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'

function useScrollMotion(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return { ref, shown }
}

export function ScrollRevealSection({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const { ref, shown } = useScrollMotion()
  return (
    <div
      ref={ref}
      data-anli-component="original-scroll-motion"
      data-motion-state={shown ? 'shown' : 'hidden'}
      className={`transition-all duration-700 ${shown ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} ${className}`}
    >
      {children}
    </div>
  )
}

export function FacilityScrollSection({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const { ref, shown } = useScrollMotion()
  return (
    <div
      ref={ref}
      data-anli-component="original-scroll-motion"
      data-motion-state={shown ? 'shown' : 'hidden'}
      className={className}
    >
      {children}
    </div>
  )
}

export function ProcessScrollSection({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const { ref, shown } = useScrollMotion()
  return (
    <div
      ref={ref}
      data-anli-component="original-scroll-motion"
      data-motion-state={shown ? 'shown' : 'hidden'}
      className={className}
    >
      {children}
    </div>
  )
}
