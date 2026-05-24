'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Container } from './shared/Container'
import { FadeIn } from './shared/FadeIn'
import {
  chatBubbleContainer,
  chatBubble,
  staggerContainer,
  staggerItem,
} from '@/lib/motion/variants'

const chips = [
  "Knows your pantry",
  "Remembers preferences",
  "Plans around your schedule",
  "Shops for you",
]

const chatMessages = [
  {
    role: "user" as const,
    text: "What can I make tonight with chicken and the veggies in my fridge?",
  },
  {
    role: "copilot" as const,
    text: "Based on your pantry, I\u2019d suggest Lemon Herb Chicken with roasted zucchini and bell peppers. You have everything you need \u2014 want me to pull up the recipe? \uD83C\uDF4B",
  },
  {
    role: "user" as const,
    text: "Yes! And add anything missing to my grocery list",
  },
  {
    role: "copilot" as const,
    text: "Done! Added fresh thyme to your grocery list. Recipe is ready in Tonight. \uD83D\uDED2\u2713",
  },
]

export function CopilotShowcase() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      className="bg-[#FAFAF7] py-10 dark:bg-neutral-950 md:py-20"
      aria-labelledby="copilot-heading"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: text */}
          <FadeIn>
            <div>
              <div className="mb-4 flex items-center gap-2">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-widest text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:ring-amber-800">
                  Plus feature
                </span>
              </div>
              <h2
                id="copilot-heading"
                className="font-serif text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 md:text-5xl"
              >
                Meet MealEase Copilot
              </h2>
              <p className="mt-3 text-lg font-medium text-neutral-600 dark:text-neutral-400">
                Your AI sous-chef that knows your whole household
              </p>
              <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                Copilot is the action layer over your family&rsquo;s food system. Ask it anything
                &mdash; &ldquo;What can I make with what&rsquo;s in my fridge?&rdquo;, &ldquo;Plan
                next week around soccer practice&rdquo;, &ldquo;We&rsquo;re having guests Saturday,
                what should I cook?&rdquo; &mdash; and it acts, not just answers.
              </p>

              {/* Capability chips */}
              <motion.div
                className="mt-6 flex flex-wrap gap-2"
                variants={prefersReducedMotion ? undefined : staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
              >
                {chips.map((chip) => (
                  <motion.span
                    key={chip}
                    variants={staggerItem}
                    className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:ring-emerald-800"
                  >
                    {chip}
                  </motion.span>
                ))}
              </motion.div>

              <div className="mt-8">
                <a
                  href="/start"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                >
                  Try Copilot free for 7 days &rarr;
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Right: mock chat UI */}
          <FadeIn delay={0.12}>
            <div className="rounded-2xl bg-white p-5 shadow-xl ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/5 sm:p-6">
              {/* Chat header */}
              <div className="mb-4 flex items-center gap-3 border-b border-neutral-100 pb-4 dark:border-neutral-800">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                    MealEase Copilot
                  </p>
                  <p className="text-xs text-emerald-500">Online</p>
                </div>
              </div>

              {/* Messages — sequential bubble reveal */}
              <motion.div
                className="space-y-3"
                variants={prefersReducedMotion ? undefined : chatBubbleContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
              >
                {chatMessages.map((msg, i) => (
                  <motion.div
                    key={i}
                    variants={chatBubble}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    style={{ willChange: 'transform, opacity' }}
                  >
                    <div
                      className={[
                        "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                        msg.role === "user"
                          ? "rounded-br-sm bg-emerald-500 text-white"
                          : "rounded-bl-sm bg-neutral-50 text-neutral-800 ring-1 ring-black/5 dark:bg-neutral-800 dark:text-neutral-100 dark:ring-white/5",
                      ].join(" ")}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
