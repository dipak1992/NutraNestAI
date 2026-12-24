import Image from 'next/image'
import { ArrowUpRight, Heart } from 'lucide-react'

type Review = {
  quote: string
  attribution: string
  source: 'TestFlight' | 'App Store'
  approvedForPublication: boolean
}

// Only public attribution and exact, permission-cleared wording belong here.
// Keep contact details and permission records outside the public repository.
const submissions: readonly Review[] = []
const reviews = submissions.filter(
  (r) => r.approvedForPublication && r.quote.trim() && r.attribution.trim(),
)

export function FamilyBadge() {
  return (
    <a href={reviews.length ? '#reviews' : '#story'} className="family-badge">
      <span aria-hidden="true">
        {['salmon-rice', 'chickpea-bowl', 'potato-tacos'].map((dish) => (
          <Image
            key={dish}
            src={'/journal/' + dish + '.webp'}
            alt=""
            width={36}
            height={36}
            sizes="36px"
            loading="eager"
          />
        ))}
      </span>
      <Heart size={15} fill="#eb9149" color="#b95c21" aria-hidden="true" />
      {reviews.length ? 'Read family reviews' : 'Built by parents of two'}
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  )
}

export function FamilyVoices() {
  if (!reviews.length) return null
  return (
    <section id="reviews" className="mx-auto max-w-6xl px-5 py-12" aria-labelledby="voices-title">
      <h2 id="voices-title" className="me-title">
        At other families’ tables
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-[repeat(auto-fit,minmax(270px,1fr))]">
        {reviews.slice(0, 3).map((r) => (
          <figure
            key={r.source + r.attribution + r.quote}
            className="rounded-3xl border border-emerald-950/15 bg-white p-6"
          >
            <blockquote className="font-serif text-xl leading-relaxed">“{r.quote}”</blockquote>
            <figcaption className="mt-5 text-sm font-semibold text-emerald-900">
              {r.attribution} ·{' '}
              {r.source === 'TestFlight' ? 'TestFlight tester' : 'App Store review'}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
