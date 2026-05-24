'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users } from 'lucide-react'
import { useHouseholdSync } from '@/lib/household/realtime'
import type { HouseholdEvent } from '@/lib/household/realtime'

interface SyncIndicatorProps {
  householdId: string | null
}

export function SyncIndicator({ householdId }: SyncIndicatorProps) {
  const [notification, setNotification] = useState<string | null>(null)

  const handleEvent = useCallback((event: HouseholdEvent) => {
    let message = ''
    switch (event.type) {
      case 'grocery_updated':
        message = `${event.payload.user_name} updated the grocery list`
        break
      case 'plan_updated':
        message = `${event.payload.user_name} changed ${event.payload.day}'s meal`
        break
      case 'pantry_updated':
        message = `${event.payload.user_name} ${event.payload.action} ${event.payload.item}`
        break
      case 'meal_cooked':
        message = `${event.payload.user_name} cooked ${event.payload.meal}`
        break
    }

    if (message) {
      setNotification(message)
      setTimeout(() => setNotification(null), 4000)
    }
  }, [])

  useHouseholdSync({ householdId, onEvent: handleEvent })

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/95 backdrop-blur-xl border border-neutral-200 shadow-lg"
        >
          <Users className="w-4 h-4 text-[#D97757]" />
          <span className="text-sm font-medium text-neutral-700">
            {notification}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
