import Image from 'next/image'
import { ArrowUpRight, Heart, Star } from 'lucide-react'
import { beta, hasReviews, reviews } from './family-proof'

function BetaScore() {
  if (!beta) return null
  return (
    <>
      <Star size={16} fill="#f6ad42" color="#a24e07" aria-hidden="true" />
      {beta.score}/5 · {beta.count} TestFlight {beta.count === 1 ? 'response' : 'responses'}
    </>
  )
}

export function FamilyBadge() {
  return (
    <a href={hasReviews ? '#reviews' : '#story'} className="family-badge">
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

      {beta ? (
        <BetaScore />
      ) : (
        <>
          <Heart size={15} fill="#eb9149" color="#b95c21" aria-hidden="true" />
          {reviews.length ? 'Read family reviews' : 'Built by parents of two'}
        </>
      )}
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  )
}
export function FamilyVoices() {
  if (!hasReviews) return null
  return (
    <section id="reviews" className="mx-auto max-w-6xl px-5 pb-10" aria-labelledby="voices-title">
      <p className="me-kicker">Family reviews</p>
      <h2 className="me-title" id="voices-title">
        What families think of MealEase
      </h2>
      {beta && (
        <p className="mt-5 flex items-center gap-2 font-semibold">
          <BetaScore />
        </p>
      )}
      {reviews.length > 0 && (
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
      )}
    </section>
  )
}
