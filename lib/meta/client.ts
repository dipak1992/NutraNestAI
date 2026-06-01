'use client'

import type { MetaEventName } from '@/lib/meta/types'

type MetaCustomData = Record<string, string | number | boolean | null | undefined>

type MetaUserData = {
  email?: string
}

type Fbq = (
  method: 'track' | 'trackCustom',
  eventName: string,
  parameters?: MetaCustomData,
  options?: { eventID?: string },
) => void

declare global {
  interface Window {
    fbq?: Fbq
  }
}

const STANDARD_EVENTS = new Set<MetaEventName>([
  'PageView',
  'ViewContent',
  'Lead',
  'CompleteRegistration',
  'StartTrial',
  'Subscribe',
  'Purchase',
])

function eventIdFor(eventName: string) {
  const id = typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`

  return `mealease-${eventName}-${id}`
}

function cleanCustomData(data?: MetaCustomData) {
  if (!data) return undefined

  return Object.fromEntries(
    Object.entries(data).filter(([, value]) => value !== undefined && value !== null),
  )
}

export function trackMetaEvent(
  eventName: MetaEventName,
  customData?: MetaCustomData,
  userData?: MetaUserData,
) {
  if (typeof window === 'undefined') return
  if (!process.env.NEXT_PUBLIC_META_PIXEL_ID) return

  const eventId = eventIdFor(eventName)
  const cleanedCustomData = cleanCustomData(customData)
  const method = STANDARD_EVENTS.has(eventName) ? 'track' : 'trackCustom'

  window.fbq?.(method, eventName, cleanedCustomData, { eventID: eventId })

  if (eventName !== 'PageView' && navigator.sendBeacon) {
    const payload = JSON.stringify({
      eventName,
      eventId,
      customData: cleanedCustomData,
      userData,
      eventSourceUrl: window.location.href,
    })
    const blob = new Blob([payload], { type: 'application/json' })
    navigator.sendBeacon('/api/meta/events', blob)
    return
  }

  if (eventName !== 'PageView') {
    void fetch('/api/meta/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        eventName,
        eventId,
        customData: cleanedCustomData,
        userData,
        eventSourceUrl: window.location.href,
      }),
    })
  }
}
