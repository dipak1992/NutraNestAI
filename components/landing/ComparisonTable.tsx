import { ArrowRight, Check, Minus, X } from 'lucide-react'
import { Container } from './shared/Container'
import { FadeIn } from './shared/FadeIn'
import { Button } from './shared/Button'
import { MobileCarouselRail } from './shared/MobileCarouselRail'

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

const providers = [
  { name: 'MealEase', detail: 'Built for families', key: 'mealease', highlight: true },
  { name: 'HelloFresh', detail: 'Meal kit delivery', key: 'hellofresh', highlight: false },
  { name: 'Mealime', detail: 'Recipe planning', key: 'mealime', highlight: false },
  { name: 'ChatGPT', detail: 'General assistant', key: 'chatgpt', highlight: false },
] as const

function parseCell(value: CellValue): { type: 'yes' | 'no' | 'partial'; label: string } {
  if (value.startsWith('yes:')) return { type: 'yes', label: value.slice(4) }
  if (value.startsWith('no:')) return { type: 'no', label: value.slice(3) }
  if (value.startsWith('partial:')) return { type: 'partial', label: value.slice(8) }
  return { type: 'yes', label: value }
}

function CellIcon({ type }: { type: 'yes' | 'no' | 'partial' }) {
  if (type === 'yes')
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400" aria-label="Included">
        <Check className="h-3.5 w-3.5" aria-hidden />
      </span>
    )
  if (type === 'no')
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-100 text-red-500 dark:bg-red-950/40 dark:text-red-400" aria-label="Not included">
        <X className="h-3.5 w-3.5" aria-hidden />
      </span>
    )
  return (
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400" aria-label="Limited">
      <Minus className="h-3.5 w-3.5" aria-hidden />
    </span>
  )
}

export function ComparisonTable() {
  return (
    <section
      className="py-10 md:py-20 bg-[#FDF6F1] dark:bg-neutral-900"
      aria-labelledby="comparison-heading"
    >
      <Container wide>
        <FadeIn>
          <div className="mx-auto mb-8 max-w-2xl text-center md:mb-12">
            <h2
              id="comparison-heading"
              className="font-serif text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 md:text-5xl"
            >
              How MealEase stacks up
            </h2>
            <p className="mt-3 text-base leading-7 text-neutral-600 dark:text-neutral-400 md:mt-4 md:text-lg">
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
              <tbody>
                {rows.map((row, i) => {
                  const me = parseCell(row.mealease)
                  const hf = parseCell(row.hellofresh)
                  const ml = parseCell(row.mealime)
                  const gpt = parseCell(row.chatgpt)
                  return (
                    <tr
                      key={row.feature}
                      className={i % 2 === 0 ? 'bg-white dark:bg-neutral-950' : 'bg-neutral-50/60 dark:bg-neutral-900/40'}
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
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </FadeIn>

        {/* Mobile cards */}
        <div className="md:hidden">
          <MobileCarouselRail
            itemClassName="w-[84%] shrink-0"
            ariaLabel="Swipe to compare MealEase with alternatives"
          >
            {providers.map((provider) => (
              <article
                key={provider.name}
                className={[
                  'h-full overflow-hidden rounded-2xl bg-white p-5 ring-1 dark:bg-neutral-950',
                  provider.highlight
                    ? 'ring-emerald-200 shadow-lg shadow-emerald-100/60 dark:ring-emerald-900/70 dark:shadow-none'
                    : 'ring-black/5 dark:ring-white/5',
                ].join(' ')}
              >
                <div className="flex min-h-[44px] items-start justify-between gap-2">
                  <div>
                    <h3 className={provider.highlight ? 'text-lg font-bold text-emerald-700 dark:text-emerald-400' : 'text-lg font-bold text-neutral-900 dark:text-neutral-100'}>
                      {provider.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                      {provider.detail}
                    </p>
                  </div>
                  {provider.highlight && (
                    <span className="shrink-0 rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                      Best fit
                    </span>
                  )}
                </div>

                <div className="mt-5 divide-y divide-neutral-100 dark:divide-neutral-800">
                  {rows.map((row) => {
                    const cell = parseCell(row[provider.key])
                    return (
                      <div
                        key={row.feature}
                        className="flex min-h-[48px] items-center justify-between gap-3 py-2.5"
                      >
                        <p className="text-xs font-medium leading-5 text-neutral-600 dark:text-neutral-400">
                          {row.feature}
                        </p>
                        <div className="flex max-w-[46%] shrink-0 items-center justify-end gap-1.5 text-right">
                          <CellIcon type={cell.type} />
                          <span className="text-xs leading-5 text-neutral-700 dark:text-neutral-300">{cell.label}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </article>
            ))}
          </MobileCarouselRail>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-xs font-medium text-neutral-500 dark:text-neutral-400">
            Swipe to compare each option
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </p>
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-8 text-center">
            <Button href="/start" className="w-full sm:w-auto">
              Try MealEase free
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <p className="mt-4 text-xs text-neutral-400 dark:text-neutral-500">
              Feature availability and pricing can change. Check provider details before choosing.
            </p>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
