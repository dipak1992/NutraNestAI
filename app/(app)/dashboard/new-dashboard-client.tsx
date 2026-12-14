'use client'

import { useEffect, useRef } from 'react'

import type { DinnerMemory } from '@/lib/instant/memory'
import { useOnboardingStore } from '@/stores/onboardingStore'
import { InstantMeal } from '@/components/instant/InstantMeal'
import { useDashboardStore } from '@/stores/dashboardStore'
import { useBudgetStore } from '@/stores/budgetStore'
import { GreetingHeader } from '@/components/dashboard/GreetingHeader'
import { ProactiveNudges } from '@/components/dashboard/ProactiveNudges'
import { BudgetBar } from '@/components/budget/BudgetBar'
import { BudgetDrawer } from '@/components/budget/BudgetDrawer'
import { BudgetSetupModal } from '@/components/budget/BudgetSetupModal'
import { TonightCard } from '@/components/dashboard/TonightCard'
import { LeftoversCard } from '@/components/dashboard/LeftoversCard'
import { WeekPlanStrip } from '@/components/dashboard/WeekPlanStrip'
import { QuickActions } from '@/components/dashboard/QuickActions'
import { NextBestActionCard } from '@/components/dashboard/NextBestActionCard'
import { WeeklyImpactCard } from '@/components/dashboard/WeeklyImpactCard'
import { PredictiveIntelligenceCard } from '@/components/dashboard/PredictiveIntelligenceCard'
import { AutonomousActionsCard } from '@/components/dashboard/AutonomousActionsCard'

import { FoodOsSetupCard } from '@/components/dashboard/FoodOsSetupCard'
import { WeeklyReminderNudge } from '@/components/shared/SaveReminderCard'
import type { DashboardPayload } from '@/lib/dashboard/types'

const REFRESH_INTERVAL_MS = 300_000 // 5 minutes

export function NewDashboardClient({
  initial,
  favorite,
  defaultCuisine,
  highProtein,
  size,
  limits,
  picky,
  incomplete,
}: {
  defaultCuisine?: string
  highProtein?: boolean
  size?: number
  favorite?: DinnerMemory
  initial: DashboardPayload
  limits?: string[]
  picky?: boolean
  incomplete?: boolean
}) {
  const setup = useOnboardingStore((s) => s.sessionDefaults)
  const session = setup?.userId === initial.user.id ? setup?.data : undefined
  const exclusions = session?.dietary.filter((v) => !['high_protein', 'mediterranean'].includes(v)) ?? []
  const hydrate = useDashboardStore((s) => s.hydrate)
  const refresh = useDashboardStore((s) => s.refresh)
  const hydrateBudget = useBudgetStore((s) => s.hydrate)
  const user = useDashboardStore((s) => s.user)
  const tonight = useDashboardStore((s) => s.tonight)
  const leftovers = useDashboardStore((s) => s.leftovers)
  const budget = useDashboardStore((s) => s.budget)
  const retention = useDashboardStore((s) => s.retention)
  const predictiveInsights = useDashboardStore((s) => s.predictiveInsights)
  const autonomousActions = useDashboardStore((s) => s.autonomousActions)
  const nudge = useDashboardStore((s) => s.nudge)
  const proactiveNudges = useDashboardStore((s) => s.proactiveNudges)
  const error = useDashboardStore((s) => s.error)

  // Only hydrate once on mount — avoid re-render loop from changing `initial` reference
  const hydratedRef = useRef(false)
  useEffect(() => {
    if (hydratedRef.current) return
    hydratedRef.current = true

    hydrate(initial)
    hydrateBudget({
      settings: {
        weeklyLimit: initial.budget.weeklyLimit,
        strictMode: false,
        zipCode: null,
        preferredStore: null,
      },
      currentWeek: {
        weekStart: new Date().toISOString().split('T')[0],
        spent: initial.budget.weekSpent,
        estimated: 0,
        mealsCooked: 0,
        breakdown: [],
      },
      history: [],
      plan: initial.user.plan,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Refresh on focus and on a slower interval. Most dashboard changes are mutation-driven.
  useEffect(() => {
    const refreshIfVisible = () => {
      if (document.visibilityState === 'visible') void refresh()
    }
    const timer = window.setInterval(refreshIfVisible, REFRESH_INTERVAL_MS)
    window.addEventListener('focus', refreshIfVisible)
    document.addEventListener('visibilitychange', refreshIfVisible)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', refreshIfVisible)
      document.removeEventListener('visibilitychange', refreshIfVisible)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Use initial data directly while store hydrates — avoids blank screen
  const displayUser = user ?? initial.user
  const displayTonight = tonight ?? initial.tonight
  const displayLeftovers = leftovers ?? initial.leftovers
  const displayRetention = retention ?? initial.retention
  const displayPredictiveInsights =
    predictiveInsights.length > 0 ? predictiveInsights : initial.predictiveInsights
  const displayAutonomousActions =
    autonomousActions.length > 0 ? autonomousActions : initial.autonomousActions
  const displayNudge = nudge ?? initial.nudge
  const displayProactiveNudges =
    proactiveNudges.length > 0 ? proactiveNudges : (initial.proactiveNudges ?? [])
  const hasWeeklyImpact =
    displayRetention.estimatedSavedThisWeek > 0 ||
    displayRetention.leftoverMealsReusedThisWeek > 0 ||
    displayRetention.plannedDays > 0 ||
    displayRetention.behaviorSignalsLearned > 0
  const showFoodOsSetup =
    !hasWeeklyImpact && displayPredictiveInsights.length === 0 && displayAutonomousActions.length === 0

  const hasLeftovers = displayLeftovers.active.length > 0

  return (
    <>
      <div
        id="main"
        className="max-w-[1400px] mx-auto px-4 md:px-8 py-6 md:py-10 pb-28 md:pb-16 space-y-6 md:space-y-8"
      >
        {/* Non-blocking error banner — shown when background refresh fails */}
        {error && (
          <div
            role="alert"
            className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800/50 dark:bg-red-950/30 dark:text-red-400"
          >
            <span className="shrink-0 text-base">⚠️</span>
            <span>
              Could not refresh dashboard data.{' '}
              <button
                onClick={() => refresh()}
                className="font-medium underline underline-offset-2 hover:no-underline"
              >
                Try again
              </button>
            </span>
          </div>
        )}

        <GreetingHeader firstName={displayUser.firstName} budget={budget} />

        {incomplete && (
          <p role="alert">
            Some preferences could not load. Check allergies and exclusions before choosing a dinner.
          </p>
        )}
        {session && initial.user.plan === 'free' && (
          <p className="text-sm">
            Your setup choices apply during this visit. Review your exclusions each time you return.
          </p>
        )}
        <InstantMeal
          limits={[...(limits ?? []), ...exclusions]}
          picky={picky || session?.cookingGoal === 'feed_picky'}
          startingGoal={
            session?.cookingGoal === 'save_money'
              ? 'budget'
              : session?.cookingGoal === 'reduce_waste'
                ? 'leftovers'
                : undefined
          }
          key={displayUser.id}
          compact
          user={displayUser.id}
          paid={initial.user.plan === 'plus'}
          favorite={favorite}
          servings={Math.max(session?.householdSize ?? 1, size || initial.household.memberCount || 1)}
          defaultCuisine={session?.dietary.includes('mediterranean') ? 'mediterranean' : defaultCuisine}
          highProtein={highProtein || session?.dietary.includes('high_protein')}
        />
        {(displayTonight.recipe || hasLeftovers) && (
          <div className={displayTonight.recipe && hasLeftovers ? 'grid gap-5 lg:grid-cols-2' : 'grid gap-5'}>
            {displayTonight.recipe && <TonightCard state={displayTonight} />}
            {hasLeftovers && <LeftoversCard state={displayLeftovers} />}
          </div>
        )}
        <WeekPlanStrip />
        <QuickActions />
        <details className="space-y-5">
          <summary className="cursor-pointer py-3 font-semibold">
            Household insights, budget and reminders
          </summary>
          <NextBestActionCard user={displayUser} retention={displayRetention} nudge={displayNudge} />

          {/* Proactive nudges — contextual, shown after the Tonight card */}
          <ProactiveNudges nudges={displayProactiveNudges} />

          {showFoodOsSetup && <FoodOsSetupCard />}

          <WeeklyImpactCard retention={displayRetention} />

          <PredictiveIntelligenceCard insights={displayPredictiveInsights} />

          <AutonomousActionsCard actions={displayAutonomousActions} />

          <WeeklyReminderNudge />

          <BudgetBar />
        </details>
      </div>

      <BudgetSetupModal />
      <BudgetDrawer />
    </>
  )
}
