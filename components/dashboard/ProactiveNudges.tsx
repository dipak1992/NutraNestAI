'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import Link from 'next/link'

interface Nudge {
  id: string
  type: string
  title: string
  body: string
  cta_label: string
  cta_href: string
  dismissible: boolean
}

export function ProactiveNudges() {
  const [nudges, setNudges] = useState<Nudge[]>([])
  const [dismissed, setDismissed] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetch('/api/dashboard/nudges')
      .then(res => res.json())
      .then(data => setNudges(data.nudges ?? []))
      .catch(() => {}) // Non-critical
  }, [])

  const visibleNudges = nudges.filter(n => !dismissed.has(n.id))

  if (visibleNudges.length === 0) return null

  return (
    <div className="space-y-2 mb-4">
      <AnimatePresence>
        {visibleNudges.map(nudge => (
          <motion.div
            key={nudge.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="flex items-start gap-3 p-3.5 rounded-2xl border border-[#D97757]/15 bg-[#D97757]/5"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-neutral-900">{nudge.title}</p>
              <p className="text-xs text-neutral-600 mt-0.5">{nudge.body}</p>
              <Link
                href={nudge.cta_href}
                className="inline-block mt-2 text-xs font-semibold text-[#D97757] hover:text-[#c5684a] transition-colors"
              >
                {nudge.cta_label} →
              </Link>
            </div>
            {nudge.dismissible && (
              <button
                onClick={() => setDismissed(prev => new Set([...prev, nudge.id]))}
                className="p-1 rounded-full hover:bg-neutral-100 transition-colors shrink-0"
                aria-label="Dismiss"
              >
                <X className="w-3.5 h-3.5 text-neutral-400" />
              </button>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
