'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Container } from './shared/Container'
import { FadeIn } from './shared/FadeIn'
import { rowStagger, rowItem } from '@/lib/motion/variants'

type CellValue = 'yes' | 'no' | 'partial' | string

interface Row {
  feature: string
  mealease: CellValue
  hellofresh: CellValue
  mealime: CellValue
  chatgpt: CellValue
}

const rows: Row[] = [
  {
    feature: 'Free plan',
    mealease: 'yes:Free forever',
    hellofresh: 'no:Paid only',
    mealime: 'partial:Free (limited)',
    chatgpt: 'partial:Free (limited)',
  },
  {
    feature: 'Personalized to your household',
    mealease: 'yes:Full family profiles',
    hellofresh: 'no:Generic recipes',
    mealime: 'partial:Basic prefs',
    chatgpt: 'no:No memory',
  },
  {
    feature: 'Fridge scan (AI vision)',
    mealease: 'yes:Yes',
    hellofresh: 'no:No',
    mealime: 'no:No',
    chatgpt: 'partial:Manual input',
  },
  {
    feature: 'Grocery list with prices',
    mealease: 'yes:Multi-retailer',
    hellofresh: 'yes:Delivers ingredients',
    mealime: 'no:No',
    chatgpt: 'no:No',
  },
  {
    feature: 'Weekly meal planning',
    mealease: 'yes:AI autopilot',
    hellofresh: 'yes:Manual',
    mealime: 'yes:Yes',
    chatgpt: 'partial:Manual',
  },
  {
    feature: 'Learns your preferences',
    mealease: 'yes:Adaptive AI',
    hellofresh: 'no:No',
    mealime: 'partial:Basic',
    chatgpt: 'no:No',
  },
  {
    feature: 'Works with what you have',
    mealease: 'yes:Pantry-first',
    hellofresh: 'no:Ships ingredients',
    mealime: 'no:No',
    chatgpt: 'partial:If you tell it',
  },
  {
    feature: 'Monthly cost',
    mealease: 'yes:Free / $9.99',
    hellofresh: 'no:$60\u2013120/mo',
    mealime: 'yes:Free / $5.99',
    chatgpt: 'yes:Free / $20',
  },
]

function parseCell(value: CellValue): { type: 'yes' | 'no' | 'partial'; label: string } {
  if (value.startsWith('yes:')) return { type: 'yes', label: value.slice(4) }
  if (value.startsWith('no:')) return { type: 'no', label: value.slice(3) }
  if (value.startsWith('partial:')) return { type: 'partial', label: value.slice(8) }
  return { type: 'yes', label: value }
}

function CellIcon({ type }: { type: 'yes' | 'no' | 'partial' }) {
  if (type === 'yes')
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400" aria-label="Yes">
        ✓
      </span>
    )
  if (type === 'no')
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-100 text-red-500 dark:bg-red-950/40 dark:text-red-400" aria-label="No">
        ✕
      </span>
    )
  return (
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400" aria-label="Partial">
      ⚠
    </span>
  )
}

export function ComparisonTable() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      className="py-10 md:py-20 bg-[#FDF6F1] dark:bg-neutral-900"
      aria-labelledby="comparison-heading"
    >
      <Container wide>
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2
              id="comparison-heading"
              className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50"
            >
              How MealEase stacks up
            </h2>
            <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">
              Built for families, not generic recipe browsing or blank chat prompts.
            </p>
          </div>
        </FadeIn>

        {/* Desktop table */}
        <FadeIn delay={0.1}>
          <div className="hidden md:block overflow-x-auto rounded-2xl ring-1 ring-black/5 dark:ring-white/5">
            <table className="w-full border-collapse bg-white dark:bg-neutral-950 text-sm">
              <thead>
                <tr>
                  <th className="py-4 px-5 text-left text-xs font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 w-[220px]">
                    Feature
                  </th>
                  {/* MealEase highlighted column */}
                  <th className="py-4 px-5 text-center bg-emerald-50 dark:bg-emerald-950/20 relative">
                    <div className="absolute -top-px left-0 right-0 h-1 rounded-t-sm bg-emerald-500" />
                    <span className="block text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      MealEase
                    </span>
                    <span className="mt-1 inline-block rounded-full bg-emerald-500 px-2.5 py-0.5 text-[10px] font-bold text-white">
                      Best for families
                    </span>
                  </th>
                  <th className="py-4 px-5 text-center text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                    HelloFresh
                  </th>
                  <th className="py-4 px-5 text-center text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                    Mealime
                  </th>
                  <th className="py-4 px-5 text-center text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                    ChatGPT
                  </th>
                </tr>
              </thead>
              <motion.tbody
                variants={prefersReducedMotion ? undefined : rowStagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
              >
                {rows.map((row, i) => {
                  const me = parseCell(row.mealease)
                  const hf = parseCell(row.hellofresh)
                  const ml = parseCell(row.mealime)
                  const gpt = parseCell(row.chatgpt)
                  return (
                    <motion.tr
                      key={row.feature}
                      variants={rowItem}
                      className={i % 2 === 0 ? 'bg-white dark:bg-neutral-950' : 'bg-neutral-50/60 dark:bg-neutral-900/40'}
                      style={{ willChange: 'transform, opacity' }}
                    >
                      <td className="py-3.5 px-5 font-medium text-neutral-800 dark:text-neutral-200">
                        {row.feature}
                      </td>
                      <td className="py-3.5 px-5 text-center bg-emerald-50/60 dark:bg-emerald-950/10">
                        <div className="flex flex-col items-center gap-1">
                          <CellIcon type={me.type} />
                          <span className="text-xs text-neutral-600 dark:text-neutral-400">{me.label}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-5 text-center">
                        <div className="flex flex-col items-center gap-1">
                          <CellIcon type={hf.type} />
                          <span className="text-xs text-neutral-500 dark:text-neutral-400">{hf.label}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-5 text-center">
                        <div className="flex flex-col items-center gap-1">
                          <CellIcon type={ml.type} />
                          <span className="text-xs text-neutral-500 dark:text-neutral-400">{ml.label}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-5 text-center">
                        <div className="flex flex-col items-center gap-1">
                          <CellIcon type={gpt.type} />
                          <span className="text-xs text-neutral-500 dark:text-neutral-400">{gpt.label}</span>
                        </div>
                      </td>
                    </motion.tr>
                  )
                })}
              </motion.tbody>
            </table>
          </div>
        </FadeIn>

        {/* Mobile cards */}
        <FadeIn delay={0.1}>
          <div className="md:hidden space-y-4">
            {rows.map((row) => {
              const me = parseCell(row.mealease)
              const hf = parseCell(row.hellofresh)
              const ml = parseCell(row.mealime)
              const gpt = parseCell(row.chatgpt)
              return (
                <div
                  key={row.feature}
                  className="rounded-2xl bg-white p-4 ring-1 ring-black/5 dark:bg-neutral-950 dark:ring-white/5"
                >
                  <p className="mb-3 text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                    {row.feature}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { name: 'MealEase', cell: me, highlight: true },
                      { name: 'HelloFresh', cell: hf, highlight: false },
                      { name: 'Mealime', cell: ml, highlight: false },
                      { name: 'ChatGPT', cell: gpt, highlight: false },
                    ].map(({ name, cell, highlight }) => (
                      <div
                        key={name}
                        className={[
                          'rounded-xl p-3',
                          highlight
                            ? 'bg-emerald-50 ring-1 ring-emerald-200 dark:bg-emerald-950/20 dark:ring-emerald-800'
                            : 'bg-neutral-50 ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/5',
                        ].join(' ')}
                      >
                        <p className={`mb-1 text-[10px] font-bold uppercase tracking-widest ${highlight ? 'text-emerald-600 dark:text-emerald-400' : 'text-neutral-500 dark:text-neutral-400'}`}>
                          {name}
                        </p>
                        <div className="flex items-center gap-1.5">
                          <CellIcon type={cell.type} />
                          <span className="text-xs text-neutral-600 dark:text-neutral-400">{cell.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-8 text-center">
            <a
              href="/start"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            >
              Try MealEase free &rarr;
            </a>
            <p className="mt-4 text-xs text-neutral-400 dark:text-neutral-500">
              Comparison based on publicly available information as of 2025.
            </p>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
