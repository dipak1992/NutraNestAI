'use client'

import { AlertTriangle, TrendingDown } from 'lucide-react'
import { motion } from 'framer-motion'

interface BudgetGuardrailProps {
  estimatedTotal: number
  weeklyBudget: number
  overBy: number
  onSuggestSwaps?: () => void
  onDismiss?: () => void
}

export function BudgetGuardrail({
  estimatedTotal,
  weeklyBudget,
  overBy,
  onSuggestSwaps,
  onDismiss,
}: BudgetGuardrailProps) {
  const percentOver = Math.round((overBy / weeklyBudget) * 100)

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-amber-200 bg-amber-50 p-4 mb-4"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-amber-900">
            ${overBy.toFixed(0)} over your ${weeklyBudget} weekly budget
          </p>
          <p className="text-xs text-amber-700 mt-1">
            Estimated total: ${estimatedTotal.toFixed(2)} ({percentOver}% over
            budget)
          </p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={onSuggestSwaps}
              className="text-xs font-medium text-amber-800 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-full transition-colors"
            >
              <TrendingDown className="w-3 h-3 inline mr-1" />
              Suggest cheaper swaps
            </button>
            <button
              onClick={onDismiss}
              className="text-xs font-medium text-amber-600 hover:text-amber-800 px-3 py-1.5 rounded-full transition-colors"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
