import Image from 'next/image'
import { ArrowUpRight, Heart, Star } from 'lucide-react'
import { proof, publishable, type Proof, type Aggregate } from './family-proof'

function Stars({ rating }: { rating: number }) {
  return (
    <span className="stars" role="img" aria-label={rating + ' out of 5 stars'}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i}>
          <Star size={18} aria-hidden />
          <Star
            size={18}
            fill="currentColor"
            aria-hidden
            style={{
              clipPath: 'inset(0 ' + (100 - Math.min(1, Math.max(0, rating - i)) * 100) + '% 0 0)',
            }}
          />
        </span>
      ))}
    </span>
  )
}
function Score({ score }: { score: Aggregate }) {
  return (
    <>
      <Stars rating={score.rating} />
      <span>
        {score.rating} · {score.count.toLocaleString('en-US')} {score.source}{' '}
        {score.count === 1 ? 'rating' : 'ratings'}
      </span>
    </>
  )
}
export function FamilyBadge({ data = proof }: { data?: Proof }) {
  const { aggregate, reviews } = publishable(data)
  return (
    <a
      href={aggregate?.sourceUrl || (reviews.length || aggregate ? '#reviews' : '#story')}
      className="family-badge"
    >
      {aggregate ? (
        <Score score={aggregate} />
      ) : (
        <>
          <Heart aria-hidden size={17} fill="#f59a60" color="#953c18" />
          {reviews.length ? 'Read family reviews' : 'Built by parents of two'}
        </>
      )}
      <ArrowUpRight size={15} aria-hidden />
    </a>
  )
}
export function FamilyVoices({ data = proof }: { data?: Proof }) {
  const { aggregate, reviews } = publishable(data)
  if (!aggregate && !reviews.length) return null
  return (
    <section id="reviews" className="me-wrap" aria-labelledby="voices-title">
      <p className="me-kicker">Family reviews</p>
      <h2 className="me-title" id="voices-title">
        Around the dinner table
      </h2>
      {aggregate && (
        <div className="rating-line">
          <Score score={aggregate} />
          {aggregate.sourceUrl && <a href={aggregate.sourceUrl}>View on the App Store ↗</a>}
        </div>
      )}
      {!!reviews.length && (
        <div className="voice-grid">
          {reviews.map((r) => (
            <figure key={r.source + r.date + r.name + r.quote}>
              {r.rating && <Stars rating={r.rating} />}
              <blockquote>“{r.quote}”</blockquote>
              <figcaption>
                {r.avatar && <Image alt="" src={r.avatar} width={48} height={48} />}
                <div>
                  <strong>{r.name}</strong>
                  {r.context && ' · ' + r.context}
                  <p>
                    {r.sourceUrl ? (
                      <a href={r.sourceUrl}>App Store review ↗</a>
                    ) : (
                      'Early feedback · TestFlight'
                    )}{' '}
                    · <time dateTime={r.date}>{r.date}</time>
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  )
}
