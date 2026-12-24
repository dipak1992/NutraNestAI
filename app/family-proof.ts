// Enter the complete, deduplicated TestFlight survey tally, including low scores.
// Index 0 counts one-star responses and index 4 counts five-star responses.
export function summarizeBeta(counts: readonly [number, number, number, number, number]) {
  if (counts.some((n) => !Number.isSafeInteger(n) || n < 0)) return null
  const count = counts.reduce((sum, n) => sum + n, 0)
  if (!count) return null
  const total = counts.reduce((sum, n, i) => sum + n * (i + 1), 0)
  return { count, score: (total / count).toFixed(1) }
}
export const beta = summarizeBeta([0, 0, 0, 0, 0])

// Only add exact quotes and display names approved for publication.
// Store consent records and private contact details outside this repository.
export const reviews: readonly {
  quote: string
  attribution: string
  source: 'TestFlight' | 'App Store'
}[] = []
export const hasReviews = Boolean(beta || reviews.length)
