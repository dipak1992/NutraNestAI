'use client'

import { useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { RealtimeChannel } from '@supabase/supabase-js'

// ─── Types ────────────────────────────────────────────────────────────────────

export type HouseholdEvent =
  | { type: 'grocery_updated'; payload: { user_name: string; action: string } }
  | { type: 'plan_updated'; payload: { user_name: string; day: string } }
  | {
      type: 'pantry_updated'
      payload: { user_name: string; item: string; action: 'added' | 'removed' }
    }
  | { type: 'meal_cooked'; payload: { user_name: string; meal: string } }

interface UseHouseholdSyncOptions {
  householdId: string | null
  onEvent?: (event: HouseholdEvent) => void
  enabled?: boolean
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useHouseholdSync({
  householdId,
  onEvent,
  enabled = true,
}: UseHouseholdSyncOptions) {
  useEffect(() => {
    if (!householdId || !enabled) return

    const supabase = createClient()
    let channel: RealtimeChannel | null = null

    channel = supabase
      .channel(`household:${householdId}`)
      .on('broadcast', { event: 'sync' }, ({ payload }) => {
        if (onEvent && payload) {
          onEvent(payload as HouseholdEvent)
        }
      })
      .subscribe()

    return () => {
      if (channel) {
        supabase.removeChannel(channel)
      }
    }
  }, [householdId, onEvent, enabled])

  const broadcast = useCallback(
    async (event: HouseholdEvent) => {
      if (!householdId) return

      const supabase = createClient()
      const channel = supabase.channel(`household:${householdId}`)

      await channel.send({
        type: 'broadcast',
        event: 'sync',
        payload: event,
      })
    },
    [householdId]
  )

  return { broadcast }
}
