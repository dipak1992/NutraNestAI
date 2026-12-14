'use client'

import { useSyncExternalStore } from 'react'

function subscribe(update: () => void) {
  window.addEventListener('storage', update)
  window.addEventListener('mealease-flag', update)
  return () => {
    window.removeEventListener('storage', update)
    window.removeEventListener('mealease-flag', update)
  }
}

export function useStoredFlag(storage: 'sessionStorage' | 'localStorage', key: string) {
  const seen = useSyncExternalStore(subscribe, () => {
    try {
      return window[storage].getItem(key) === '1'
    } catch {
      return true
    }
  }, () => true)
  function markSeen() {
    window[storage].setItem(key, '1')
    window.dispatchEvent(new Event('mealease-flag'))
  }
  return [seen, markSeen] as const
}
