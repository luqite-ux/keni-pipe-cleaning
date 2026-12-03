'use client'

import type { ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'

export function CertificateRailSection({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleTrue()
      return
    }
    function setVisibleTrue() {
      setShown(true)
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-anli-component="original-certificate-motion"
      data-motion-state={shown ? 'shown' : 'hidden'}
      className={className}
    >
      {children}
    </div>
  )
}
