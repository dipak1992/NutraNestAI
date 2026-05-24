'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Users, Sparkles, ShoppingCart } from 'lucide-react'
import { Container } from './shared/Container'
import { FadeIn } from './shared/FadeIn'
import {
  staggerContainer,
  staggerItem,
  badgePop,
  premiumEase,
} from '@/lib/motion/variants'

const steps = [
  {
    number: 1,
    icon: Users,
    title: "Tell us about your household",
    description:
      "Set your family size, dietary needs, and what\u2019s in your pantry. Takes 60 seconds.",
  },
  {
    number: 2,
    icon: Sparkles,
    title: "Get tonight\u2019s dinner",
    description:
      "AI picks the perfect meal for your household right now \u2014 based on what you have, who\u2019s eating, and your preferences.",
  },
  {
    number: 3,
    icon: ShoppingCart,
    title: "Shop or cook",
    description:
      "Add missing ingredients to your grocery list with one tap, or follow the step-by-step recipe.",
  },
]

export function HowItWorks() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      className="bg-[#FAFAF7] py-10 dark:bg-neutral-950 md:py-20"
      aria-labelledby="how-it-works-heading"
    >
      <Container>
        <FadeIn>
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <h2
              id="how-it-works-heading"
              className="font-serif text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 md:text-5xl"
            >
              How MealEase Works
            </h2>
            <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">
              From fridge to dinner in 3 steps
            </p>
          </div>
        </FadeIn>

        <motion.div
          className="grid gap-6 sm:grid-cols-3 md:gap-8"
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                variants={staggerItem}
                style={{ willChange: 'transform, opacity' }}
              >
                <div className="relative flex h-full flex-col rounded-2xl bg-white p-7 ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/5">
                  {/* Number badge + icon */}
                  <div className="mb-5 flex items-center gap-3">
                    <motion.span
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-white shadow-md shadow-emerald-500/25"
                      variants={badgePop}
                    >
                      {step.number}
                    </motion.span>
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-neutral-900 dark:text-neutral-50">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        <FadeIn delay={0.35}>
          <div className="mt-10 text-center">
            <a
              href="/start"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            >
              Try it free &rarr;
            </a>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
