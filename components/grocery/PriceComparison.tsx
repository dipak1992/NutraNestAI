'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, ExternalLink, TrendingDown } from 'lucide-react'

interface RetailerPrice {
  retailer: string
  logo_emoji: string
  estimated_total: number
  item_count: number
  missing_items: number
  url: string
  savings_vs_highest: number
}

interface PriceComparisonProps {
  items: Array<{ name: string; quantity: string }>
  comparisons: RetailerPrice[]
  loading?: boolean
}

export function PriceComparison({ items, comparisons, loading }: PriceComparisonProps) {
  const [selectedRetailer, setSelectedRetailer] = useState<string | null>(null)

  if (loading) {
    return (
      <div className="rounded-2xl border border-neutral-100 bg-white p-6 animate-pulse">
        <div className="h-5 bg-neutral-100 rounded w-48 mb-4" />
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-16 bg-neutral-50 rounded-xl" />
          ))}
        </div>
      </div>
    )
  }

  if (comparisons.length === 0) return null

  const sorted = [...comparisons].sort((a, b) => a.estimated_total - b.estimated_total)

  return (
    <div className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <ShoppingCart className="w-4 h-4 text-[#D97757]" />
        <h3 className="text-sm font-semibold text-neutral-900">Price Comparison</h3>
        <span className="text-xs text-neutral-400 ml-auto">{items.length} items</span>
      </div>

      <div className="space-y-2">
        {sorted.map((retailer, i) => {
          const isCheapest = i === 0
          const isSelected = selectedRetailer === retailer.retailer

          return (
            <motion.button
              key={retailer.retailer}
              onClick={() => setSelectedRetailer(isSelected ? null : retailer.retailer)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 text-left ${
                isCheapest
                  ? 'border-[#D97757]/30 bg-[#D97757]/5'
                  : 'border-neutral-100 hover:border-neutral-200 bg-white'
              }`}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-xl">{retailer.logo_emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-neutral-900">{retailer.retailer}</span>
                  {isCheapest && (
                    <span className="text-[10px] font-semibold text-[#D97757] bg-[#D97757]/10 px-1.5 py-0.5 rounded-full">
                      BEST PRICE
                    </span>
                  )}
                </div>
                {retailer.missing_items > 0 && (
                  <span className="text-[11px] text-amber-600">
                    {retailer.missing_items} item{retailer.missing_items > 1 ? 's' : ''} unavailable
                  </span>
                )}
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-neutral-900">
                  ${retailer.estimated_total.toFixed(2)}
                </span>
                {retailer.savings_vs_highest > 0 && (
                  <div className="flex items-center gap-0.5 text-[11px] text-green-600">
                    <TrendingDown className="w-3 h-3" />
                    Save ${retailer.savings_vs_highest.toFixed(0)}
                  </div>
                )}
              </div>
            </motion.button>
          )
        })}
      </div>

      <AnimatePresence>
        {selectedRetailer && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 overflow-hidden"
          >
            <a
              href={sorted.find(r => r.retailer === selectedRetailer)?.url ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#D97757] text-white text-sm font-semibold hover:bg-[#c5684a] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Shop at {selectedRetailer}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
