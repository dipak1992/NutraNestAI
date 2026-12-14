'use client'

import { useEffect, useState } from 'react'
import type { PaywallStatus } from './server'
import {
  FREE_PLAN_PREVIEW_DAYS,
  FREE_TONIGHT_SWIPE_LIMIT,
  FREE_DAILY_GENERATIONS,
} from '@/lib/paywall/config'

export type ClientPaywallStatus = PaywallStatus

// Components mounting together can share a read. Never retain a completed
// response across navigation, account changes or a checkout return.
let pending: Promise<ClientPaywallStatus> | undefined
function loadStatus() {
  if (!pending) {
    pending = fetch('/api/paywall/status', { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Failed to load paywall status')
        return response.json() as Promise<ClientPaywallStatus>
      })
      .finally(() => {
        pending = undefined
      })
  }
  return pending
}

const DEFAULT_STATUS: ClientPaywallStatus = {
  isAuthenticated: false,
  tier: 'free',
  isPro: false,
  isTempPro: false,
  effectivePlanPreviewDays: FREE_PLAN_PREVIEW_DAYS,
  freePlanPreviewDays: FREE_PLAN_PREVIEW_DAYS,
  freeTonightSwipeLimit: FREE_TONIGHT_SWIPE_LIMIT,
  freeDailyGenerations: FREE_DAILY_GENERATIONS,
  bonusDays: 0,
  tempProUntil: null,
}

export function usePaywallStatus() {
  const [status, setStatus] = useState<ClientPaywallStatus>(DEFAULT_STATUS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    loadStatus()
      .then((nextStatus) => {
        if (active) setStatus(nextStatus)
      })
      .catch(() => {
        if (active) setStatus(DEFAULT_STATUS)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return { status, loading }
}
