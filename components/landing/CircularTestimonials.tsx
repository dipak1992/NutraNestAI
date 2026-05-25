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
    }, 5200)

    return stopAutoplay
  }, [autoplay, shouldReduceMotion, stopAutoplay, testimonialsLength])

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') handlePrev()
      if (event.key === 'ArrowRight') handleNext()
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleNext, handlePrev])

  return (
    <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-[1.5rem] border border-orange-100 bg-[#FFFDF8] shadow-lg shadow-orange-100/30 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-none">
      <div className="grid gap-0 md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative bg-neutral-950 p-5 text-white md:p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(217,119,87,0.28),transparent_34%)]" />
          <div className="relative z-10 flex h-full min-h-[230px] flex-col justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3B18E] ring-1 ring-white/10">
                <Quote className="h-3.5 w-3.5" aria-hidden />
                Family review
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTestimonial.src}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className="mt-6 flex items-center gap-4"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/15">
                    <Image
                      src={activeTestimonial.src}
                      alt={activeTestimonial.name}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-bold leading-tight">
                      {activeTestimonial.name}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#F3B18E]">
                      {activeTestimonial.designation}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex gap-2" aria-label="Select review">
              {testimonials.map((testimonial, index) => (
                <motion.button
                  key={testimonial.name}
                  type="button"
                  onClick={() => {
                    stopAutoplay()
                    setActiveIndex(index)
                  }}
                  aria-label={`Show testimonial ${index + 1}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  className="relative h-2 rounded-full bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3B18E]"
                  animate={{
                    width: index === activeIndex ? 30 : 8,
                    backgroundColor: index === activeIndex ? '#F3B18E' : 'rgba(255,255,255,0.25)',
                  }}
                  transition={{ type: 'spring', stiffness: 500, damping: 34 }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex min-h-[230px] flex-col justify-between p-5 md:p-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeIndex}
              initial={shouldReduceMotion ? false : { opacity: 0, x: 22 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
              transition={{ type: 'spring', stiffness: 250, damping: 28 }}
            >
              <div className="flex gap-1 text-[#D97757]" aria-label="Five star review">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-5">
                <p className="font-serif text-2xl font-bold leading-tight text-neutral-950 dark:text-neutral-50 md:text-3xl">
                  {activeTestimonial.quote.split(' ').map((word, index) => (
                    <motion.span
                      key={`${activeIndex}-${word}-${index}`}
                      initial={shouldReduceMotion ? false : { filter: 'blur(7px)', opacity: 0, y: 8 }}
                      animate={shouldReduceMotion ? { opacity: 1 } : { filter: 'blur(0px)', opacity: 1, y: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1], delay: Math.min(0.03 * index, 0.34) }}
                      className="inline-block"
                    >
                      {word}&nbsp;
                    </motion.span>
                  ))}
                </p>
              </blockquote>
              <p className="mt-4 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                Short feedback from early households using MealEase for dinner decisions.
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex justify-end gap-3">
            <div className="flex gap-3">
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
      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-neutral-950 text-white shadow-sm transition-colors hover:bg-[#D97757] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:ring-offset-2 dark:bg-white dark:text-neutral-950 dark:hover:bg-[#F3B18E]"
    >
      {children}
    </button>
  )
}
