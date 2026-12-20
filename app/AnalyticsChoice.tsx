'use client'
import { useSyncExternalStore, useState } from 'react'
import { allowed, preference } from './measure'

function subscribe(refresh: () => void) {
  window.addEventListener('storage', refresh)
  return () => window.removeEventListener('storage', refresh)
}

export function AnalyticsChoice() {
  const on = useSyncExternalStore(subscribe, allowed, () => false)
  const [note, setNote] = useState('')
  function choose() {
    try {
      localStorage.setItem(preference, on ? 'no' : 'yes')
      if (!on && !allowed()) {
        localStorage.removeItem(preference)
        setNote('Your browser privacy settings keep analytics off.')
        return
      }
      window.location.reload()
    } catch {
      setNote('This browser could not save the preference.')
    }
  }
  return (
    <div className="my-6">
      <button
        type="button"
        onClick={choose}
        className="cursor-pointer rounded-full border px-4 py-2 text-sm"
      >
        {on ? 'Turn off analytics' : 'Allow optional analytics'}
      </button>
      <p role="status">{note}</p>
    </div>
  )
}
