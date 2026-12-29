'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import { MealEaseLogo } from '@/components/ui/MealEaseLogo'

export function SaveFirstPlanClient() {
  const router = useRouter()
  const [message, setMessage] = useState('Saving your first dinner plan...')

  const started = useRef(false)
  useEffect(() => {
    if (started.current) return
    started.current = true
    async function save() {
      const raw = window.localStorage.getItem('mealease:first-plan')
      if (!raw) {
        router.replace('/onboarding')
        return
      }

      try {
        const parsed = JSON.parse(raw) as {
          plan?: unknown
          groceryList?: unknown
          activation?: unknown
          weekStart?: string
        }
        const res = await fetch('/api/start-plan/save', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            plan: parsed.plan,
            groceryList: parsed.groceryList,
            activation: parsed.activation,
            weekStart: parsed.weekStart,
          }),
        })
        if (res.status === 409) {
          window.localStorage.removeItem('mealease:first-plan')
          setMessage('You already have a plan for this week. Opening it without changes…')
          router.replace('/planner')
          return
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        window.localStorage.removeItem('mealease:first-plan')
        setMessage('Saved. Opening your grocery list...')
        router.replace('/grocery-list')
      } catch {
        setMessage('We couldn’t save your dinner. Finish setup and try again.')
        router.replace('/onboarding')
      }
    }

    void save()
  }, [router])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FBFAF3] px-4 text-center">
      <MealEaseLogo size="lg" />
      <Loader2 className="mt-8 h-6 w-6 animate-spin text-[#D97757]" />
      <p className="mt-4 text-sm font-medium text-slate-600">{message}</p>
    </main>
  )
}
