'use client'

import { useEffect, useState, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { modalBackdrop, modalContent } from '@/lib/motion/variants'

const STORAGE_KEY_DISMISSED = 'mealease_exit_dismissed'
const STORAGE_KEY_CAPTURED = 'mealease_exit_captured'

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function ExitIntentCapture() {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [captured, setCaptured] = useState(false)
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    // Read persisted state
    const wasDismissed = localStorage.getItem(STORAGE_KEY_DISMISSED) === 'true'
    const wasCaptured = localStorage.getItem(STORAGE_KEY_CAPTURED) === 'true'
    if (wasDismissed || wasCaptured) {
      setDismissed(wasDismissed)
      setCaptured(wasCaptured)
      return
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        setVisible(true)
      }
    }

    document.addEventListener('mouseleave', handleMouseLeave)

    // Also show after 45 seconds of inactivity
    timerRef.current = setTimeout(() => {
      setVisible(true)
    }, 45000)

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave)
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [dismissed, captured])

  function handleDismiss() {
    setVisible(false)
    setDismissed(true)
    localStorage.setItem(STORAGE_KEY_DISMISSED, 'true')
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (data.success) {
        setSuccess(true)
        setCaptured(true)
        localStorage.setItem(STORAGE_KEY_CAPTURED, 'true')
        setTimeout(() => setVisible(false), 3000)
      } else {
        setError(data.error ?? 'Something went wrong. Please try again.')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const showModal = visible && !dismissed && !captured

  return (
    <AnimatePresence>
      {showModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-intent-heading"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleDismiss}
            aria-hidden
            variants={prefersReducedMotion ? undefined : modalBackdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/5"
            variants={prefersReducedMotion ? undefined : modalContent}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{ willChange: 'transform, opacity' }}
          >
            {/* Close button */}
            <button
              onClick={handleDismiss}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-600 dark:hover:bg-neutral-800 dark:hover:text-neutral-300"
              aria-label="Close"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {success ? (
              <div className="py-4 text-center">
                <div className="mb-3 text-4xl">&#x2705;</div>
                <h2 className="font-serif text-2xl font-bold text-neutral-900 dark:text-neutral-50">
                  You&rsquo;re in!
                </h2>
                <p className="mt-2 text-neutral-600 dark:text-neutral-400">Check your email.</p>
              </div>
            ) : (
              <>
                <div className="mb-6 text-center">
                  <div className="mb-3 text-4xl">&#x1F37D;&#xFE0F;</div>
                  <h2
                    id="exit-intent-heading"
                    className="font-serif text-2xl font-bold text-neutral-900 dark:text-neutral-50"
                  >
                    Wait &mdash; get your free dinner plan
                  </h2>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                    Join 500+ families using MealEase to solve the &ldquo;what&rsquo;s for dinner?&rdquo; problem
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="flex-1 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-50 dark:placeholder-neutral-500"
                      aria-label="Email address"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-500/25 transition hover:bg-emerald-600 disabled:opacity-60"
                    >
                      {submitting ? 'Sending\u2026' : 'Get my free plan \u2192'}
                    </button>
                  </div>
                  {error && (
                    <p className="mt-2 text-xs text-red-500" role="alert">
                      {error}
                    </p>
                  )}
                </form>

                <p className="mt-4 text-center text-xs text-neutral-400 dark:text-neutral-500">
                  No spam. Unsubscribe anytime.
                </p>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
