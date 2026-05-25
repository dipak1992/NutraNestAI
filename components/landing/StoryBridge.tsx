import { Brain, CalendarDays, ShoppingCart } from 'lucide-react'
import { Container } from './shared/Container'
import { FadeIn } from './shared/FadeIn'

const outcomes = [
  {
    icon: Brain,
    title: 'Household memory',
    body: 'MealEase keeps the preferences, dislikes, budget, and pantry context generic recipe tools forget.',
  },
  {
    icon: CalendarDays,
    title: 'Dinner decisions',
    body: 'Tonight can become the week: faster approvals, fewer repeats, and meals that fit real schedules.',
  },
  {
    icon: ShoppingCart,
    title: 'Grocery handoff',
    body: 'Plans turn into organized lists with pantry deductions, budget signals, and practical export options.',
  },
] as const

export function StoryBridge() {
  return (
    <section className="bg-[#FBFAF3] py-10 dark:bg-neutral-900 md:py-14">
      <Container>
        <FadeIn>
          <div className="grid gap-7 rounded-[1.75rem] border border-orange-100 bg-white p-5 shadow-lg shadow-orange-100/25 dark:border-neutral-800 dark:bg-neutral-950 dark:shadow-none md:grid-cols-[0.82fr_1.18fr] md:p-7">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#D97757]">
                Why it compounds
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50 md:text-4xl">
                The first dinner is the proof. The system is the habit.
              </h2>
              <p className="mt-3 text-base leading-7 text-neutral-600 dark:text-neutral-400">
                MealEase is not another recipe wall. It connects the three jobs families repeat every week:
                decide what to cook, respect the household, and get the grocery list ready.
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {outcomes.map((item) => {
                const Icon = item.icon

                return (
                  <article
                    key={item.title}
                    className="rounded-2xl bg-[#FBFAF3] p-4 ring-1 ring-orange-100 dark:bg-neutral-900 dark:ring-neutral-800"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#D97757] shadow-sm dark:bg-neutral-950">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-sm font-bold text-neutral-950 dark:text-neutral-50">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                      {item.body}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
