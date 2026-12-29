import { download, isListing } from './ios-link'

type Evidence = {
  source: 'TestFlight' | 'App Store'
  sourceUrl?: string
  permission: 'pending' | 'approved' | 'withdrawn'
  verifiedOn: string
  status: 'draft' | 'published'
}
export type Aggregate = Evidence & { rating: number; count: number }
export type Review = Evidence & {
  name: string
  quote: string
  date: string
  context?: string
  avatar?: string
  rating?: number
}
export type Proof = { aggregate?: Aggregate; reviews: readonly Review[] }

// Enter only material cleared for publication. Keep consent records elsewhere.
const submitted: Proof = { reviews: [] }

function validDate(value: string) {
  const time = Date.parse(value)
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    time <= Date.now() &&
    new Date(time).toISOString().startsWith(value)
  )
}
function approved(e: Evidence) {
  return (
    e?.status === 'published' &&
    e.permission === 'approved' &&
    validDate(e.verifiedOn) &&
    (e.source === 'TestFlight'
      ? e.sourceUrl === undefined
      : e.source === 'App Store' && isListing(e.sourceUrl))
  )
}
const ratingOK = (rating: number) => Number.isFinite(rating) && rating >= 1 && rating <= 5
const nonempty = (value: unknown) => typeof value === 'string' && value.trim().length > 0
export function publishable(proof: Proof): Proof {
  const score = proof?.aggregate
  return {
    aggregate:
      score &&
      approved(score) &&
      ratingOK(score.rating) &&
      Number.isSafeInteger(score.count) &&
      score.count > 0
        ? score
        : undefined,
    reviews: Array.isArray(proof?.reviews)
      ? proof.reviews.filter(
          (r) =>
            approved(r) &&
            nonempty(r.name) &&
            nonempty(r.quote) &&
            validDate(r.date) &&
            r.date <= r.verifiedOn &&
            (r.rating === undefined || ratingOK(r.rating)) &&
            (r.context === undefined || nonempty(r.context)) &&
            (r.avatar === undefined ||
              (typeof r.avatar === 'string' && /^\/w1\/[a-z0-9-]+\.webp$/.test(r.avatar))),
        )
      : [],
  }
}
const reviewed = publishable(submitted)
export const proof: Proof = download ? reviewed : {
  aggregate: reviewed.aggregate?.source === 'TestFlight' ? reviewed.aggregate : undefined,
  reviews: reviewed.reviews.filter((review) => review.source === 'TestFlight'),
}
