'use client'

import { useEffect } from 'react'
import { initStandardConversionTracking } from '@/lib/analytics-events'

export function AnalyticsListener() {
  useEffect(() => initStandardConversionTracking({ locales: ['en'] }), [])
  return null
}
