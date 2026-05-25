'use client'

import { useEffect, useState } from 'react'
import { Container } from './shared/Container'
import { FadeIn } from './shared/FadeIn'
import { CircularTestimonials } from './CircularTestimonials'
import { socialProof, DYNAMIC_STATS_ENDPOINT } from '@/config/social-proof'

const carouselTestimonials = socialProof.testimonials.map((testimonial) => ({
  quote: `"${testimonial.quote}"`,
  name: testimonial.name,
  designation: testimonial.city,
  src: testimonial.photo,
}))

interface DynamicStats {
  users: number
  mealsSuggested: number
  families: number
}

function formatNumber(n: number): string {
  return n.toLocaleString('en-US') + '+'
}

export function SocialProof() {
  const [stats, setStats] = useState<DynamicStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(DYNAMIC_STATS_ENDPOINT)
      .then((res) => res.json())
      .then((data: DynamicStats) => {
        setStats(data)
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [])

  const displayStats = [
    {
      value: loading ? null : stats ? formatNumber(stats.mealsSuggested) : socialProof.recipesInLibrary,
      label: socialProof.recipesInLibraryLabel,
    },
    {
      value: socialProof.noCardNeeded,
      label: socialProof.noCardNeededLabel,
    },
    {
      value: loading ? null : stats ? formatNumber(stats.families) : socialProof.builtForFamilies,
      label: 'Households served',
    },
    {
      value: `${socialProof.hoursSavedPerWeek}h`,
      label: 'planning time saved weekly',
    },
  ]

  return (
    <section
      className="bg-white py-10 dark:bg-neutral-950 md:py-18"
      aria-labelledby="social-proof-heading"
    >
      <Container>
        <FadeIn>
          <div className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
            <h2
              id="social-proof-heading"
              className="font-serif text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 md:text-4xl"
            >
              Reviews from early households
            </h2>
            <p className="mt-3 text-base leading-7 text-neutral-600 dark:text-neutral-400">
              Short, practical feedback from families testing the dinner loop.
            </p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="mx-auto mb-7 grid max-w-4xl grid-cols-2 gap-3 text-center md:grid-cols-4">
            {displayStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-[#FBFAF3] p-3 ring-1 ring-orange-100 dark:bg-neutral-900 dark:ring-neutral-800">
                <div className="font-serif text-2xl font-bold leading-none text-[#D97757] md:text-3xl">
                  {stat.value === null ? (
                    <div className="mx-auto h-7 w-20 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-700" />
                  ) : (
                    stat.value
                  )}
                </div>
                <div className="mx-auto mt-1 max-w-[9rem] text-xs leading-snug text-neutral-500 dark:text-neutral-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <CircularTestimonials testimonials={carouselTestimonials} />
        </FadeIn>
      </Container>
    </section>
  )
}
