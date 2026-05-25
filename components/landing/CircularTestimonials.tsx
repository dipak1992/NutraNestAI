'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react'

type Testimonial = {
  quote: string
  name: string
  designation: string
  src: string
}

type CircularTestimonialsProps = {
  testimonials: Testimonial[]
  autoplay?: boolean
}

export function CircularTestimonials({
  testimonials,
  autoplay = true,
}: CircularTestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const autoplayIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const shouldReduceMotion = useReducedMotion()
  const testimonialsLength = testimonials.length
  const activeTestimonial = useMemo(
    () => testimonials[activeIndex],
    [activeIndex, testimonials],
  )

  const stopAutoplay = useCallback(() => {
    if (autoplayIntervalRef.current) {
      clearInterval(autoplayIntervalRef.current)
      autoplayIntervalRef.current = null
    }
  }, [])

  const selectTestimonial = useCallback((index: number) => {
    stopAutoplay()
    setActiveIndex(index)
  }, [stopAutoplay])

  const handleNext = useCallback(() => {
    stopAutoplay()
    setActiveIndex((prev) => (prev + 1) % testimonialsLength)
  }, [stopAutoplay, testimonialsLength])

  const handlePrev = useCallback(() => {
    stopAutoplay()
    setActiveIndex((prev) => (prev - 1 + testimonialsLength) % testimonialsLength)
  }, [stopAutoplay, testimonialsLength])

  useEffect(() => {
    if (!autoplay || shouldReduceMotion || testimonialsLength <= 1) return

    autoplayIntervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonialsLength)
    }, 6000)

    return stopAutoplay
  }, [autoplay, shouldReduceMotion, stopAutoplay, testimonialsLength])

  return (
    <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-orange-100 bg-[#FFFDF8] shadow-lg shadow-orange-100/35 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-none">
      <div className="grid md:grid-cols-[17.5rem_1fr]">
        <div className="relative bg-neutral-950 px-5 py-6 text-white md:px-6">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(217,119,87,0.3),transparent_45%)]"
          />
          <div className="relative flex h-full flex-col justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3B18E] ring-1 ring-white/10">
                <Quote className="h-3.5 w-3.5" aria-hidden />
                Early review
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTestimonial.src}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                  className="mt-6 flex items-center gap-4"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15">
                    <Image
                      src={activeTestimonial.src}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-xl font-bold leading-tight">
                      {activeTestimonial.name}
                    </p>
                    <p className="mt-1 text-sm text-white/65">
                      {activeTestimonial.designation}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2" aria-label="Select review">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.name}
                  type="button"
                  onClick={() => selectTestimonial(index)}
                  aria-label={`Show testimonial ${index + 1}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  className={[
                    'h-2 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3B18E]',
                    index === activeIndex ? 'w-7 bg-[#F3B18E]' : 'w-2 bg-white/30',
                  ].join(' ')}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex min-h-[15rem] flex-col justify-between p-5 sm:p-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeIndex}
              initial={shouldReduceMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
            >
              <div className="flex gap-1 text-[#D97757]" role="img" aria-label="Five star review">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-4">
                <p className="font-serif text-2xl font-bold leading-tight text-neutral-950 dark:text-neutral-50 md:text-[1.7rem]">
                  {activeTestimonial.quote}
                </p>
              </blockquote>
              <p className="mt-4 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                Feedback from households using MealEase to plan dinner and prepare a grocery list.
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex justify-end gap-2">
            <ArrowButton label="Previous testimonial" onClick={handlePrev}>
              <ArrowLeft className="h-4 w-4" aria-hidden />
            </ArrowButton>
            <ArrowButton label="Next testimonial" onClick={handleNext}>
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ArrowButton>
          </div>
        </div>
      </div>
    </div>
  )
}

function ArrowButton({
  children,
  label,
  onClick,
}: {
  children: ReactNode
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-neutral-950 text-white transition-colors hover:bg-[#D97757] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:ring-offset-2 dark:bg-white dark:text-neutral-950 dark:hover:bg-[#F3B18E]"
    >
      {children}
    </button>
  )
}
