import Image from 'next/image'
import { CheckCircle2, ShieldCheck } from 'lucide-react'
import { Container } from './shared/Container'
import { socialProof } from '@/config/social-proof'

const proofStats = [
  {
    value: socialProof.recipesInLibrary,
    label: socialProof.recipesInLibraryLabel,
  },
  {
    value: socialProof.noCardNeeded,
    label: socialProof.noCardNeededLabel,
  },
  {
    value: socialProof.builtForFamilies,
    label: 'Early household testing',
  },
  {
    value: `~${socialProof.hoursSavedPerWeek}h`,
    label: 'Planning time saved weekly',
  },
]

export function SocialProofStrip() {
  return (
    <section
      className="border-y border-orange-100 bg-white py-5 dark:border-neutral-800 dark:bg-neutral-950 sm:py-6"
      aria-label="MealEase proof points"
    >
      <Container>
        <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {proofStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-[#FBFAF3] px-4 py-3 ring-1 ring-orange-100 dark:bg-neutral-900 dark:ring-neutral-800"
              >
                <p className="font-serif text-2xl font-bold leading-none text-[#D97757] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-semibold leading-snug text-neutral-500 dark:text-neutral-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 lg:min-w-[330px]">
            <div className="flex -space-x-2" aria-hidden>
              {socialProof.testimonials.slice(0, 5).map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-white dark:ring-neutral-950"
                >
                  <Image
                    src={testimonial.photo}
                    alt=""
                    fill
                    sizes="36px"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
            <p className="flex items-center gap-2 text-sm font-semibold leading-snug text-neutral-700 dark:text-neutral-300">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
              Honest early-stage proof from families testing the dinner loop.
            </p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400 sm:justify-start">
          {['Free forever plan', 'No credit card', 'Demo before signup'].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 ring-1 ring-orange-100 dark:bg-neutral-900 dark:ring-neutral-800"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden />
              {item}
            </span>
          ))}
        </div>
      </Container>
    </section>
  )
}
