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
      className="bg-white py-10 dark:bg-neutral-950 md:py-28"
      aria-labelledby="social-proof-heading"
    >
      <Container>
        <FadeIn>
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <h2
              id="social-proof-heading"
              className="font-serif text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 md:text-5xl"
            >
              Built for shared households,{' '}
              <span className="italic text-[#D97757]">not solo recipe browsing.</span>
            </h2>
            <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">
              Real dinner routines shaped the product: fewer repeat grocery debates, clearer meal approvals, and visible time and waste savings for the whole household.
            </p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="mb-10 grid grid-cols-2 gap-x-4 gap-y-8 text-center md:mb-14 md:grid-cols-4 md:gap-12">
            {displayStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-serif text-[2.15rem] font-bold leading-[0.95] text-[#D97757] md:text-5xl md:leading-none">
                  {stat.value === null ? (
                    <div className="mx-auto h-10 w-24 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-700" />
                  ) : (
                    stat.value
                  )}
                </div>
                <div className="mx-auto mt-2 max-w-[9rem] text-xs leading-snug text-neutral-500 dark:text-neutral-400 md:text-sm">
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
