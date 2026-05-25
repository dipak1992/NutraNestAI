import { Container } from './shared/Container'
import { FadeIn } from './shared/FadeIn'
import { CircularTestimonials } from './CircularTestimonials'
import { socialProof } from '@/config/social-proof'

const carouselTestimonials = socialProof.testimonials.map((testimonial) => ({
  quote: `"${testimonial.quote}"`,
  name: testimonial.name,
  designation: testimonial.city,
  src: testimonial.photo,
}))

export function SocialProof() {
  return (
    <section
      className="bg-white py-10 dark:bg-neutral-950 md:py-16"
      aria-labelledby="social-proof-heading"
    >
      <Container>
        <FadeIn>
          <div className="mx-auto mb-7 max-w-xl text-center md:mb-9">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#D97757]">
              Household feedback
            </p>
            <h2
              id="social-proof-heading"
              className="mt-2 font-serif text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 md:text-4xl"
            >
              Reviews from early families
            </h2>
            <p className="mt-3 text-base leading-7 text-neutral-600 dark:text-neutral-400">
              Practical feedback from households testing dinner planning and grocery handoff.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <CircularTestimonials testimonials={carouselTestimonials} />
        </FadeIn>
      </Container>
    </section>
  )
}
