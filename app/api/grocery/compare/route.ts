import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { items, postal_code } = await req.json()

  if (!items || !Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: 'No items provided' }, { status: 400 })
  }

  // Build comparison data from available providers
  const comparisons = await buildComparisons(items, postal_code)

  return NextResponse.json({ comparisons })
}

async function buildComparisons(
  items: Array<{ name: string; quantity: string }>,
  _postalCode?: string,
) {
  // Estimate costs per retailer based on item categories
  const retailers = [
    { retailer: 'Instacart', logo_emoji: '🥕', base_multiplier: 1.0, url: 'https://www.instacart.com' },
    { retailer: 'Walmart', logo_emoji: '🏪', base_multiplier: 0.85, url: 'https://www.walmart.com/grocery' },
    { retailer: 'Amazon Fresh', logo_emoji: '📦', base_multiplier: 0.95, url: 'https://www.amazon.com/fresh' },
    { retailer: 'Kroger', logo_emoji: '🛒', base_multiplier: 0.90, url: 'https://www.kroger.com' },
  ]

  // Simple cost estimation per item (would be replaced with real API calls when available)
  const baseTotal = items.length * 4.50 // Average $4.50 per ingredient

  // Deterministic "missing items" based on item count to avoid randomness in API responses
  const results = retailers.map((r, idx) => ({
    retailer: r.retailer,
    logo_emoji: r.logo_emoji,
    estimated_total: Math.round(baseTotal * r.base_multiplier * 100) / 100,
    item_count: items.length,
    missing_items: items.length > 8 && idx === 3 ? 1 : 0, // Kroger may miss 1 item for large lists
    url: r.url,
    savings_vs_highest: 0,
  }))

  // Calculate savings vs highest
  const highest = Math.max(...results.map(r => r.estimated_total))
  results.forEach(r => {
    r.savings_vs_highest = Math.round((highest - r.estimated_total) * 100) / 100
  })

  return results
}
