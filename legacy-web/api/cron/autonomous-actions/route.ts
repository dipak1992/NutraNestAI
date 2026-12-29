import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServiceClient } from '@/lib/supabase/service'

/**
 * GET /api/cron/autonomous-actions
 *
 * Cron-triggered route that generates proactive suggestions for users
 * based on their household context (expiring pantry items, missing plans, etc.)
 *
 * Runs daily at 2 PM UTC (9 AM CST) — before the dinner decision window.
 */

function authorized(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET
  if (!cronSecret && process.env.NODE_ENV === 'production') return false
  return !cronSecret || request.headers.get('authorization') === `Bearer ${cronSecret}`
}

function getWeekStart(): string {
  const now = new Date()
  const day = now.getDay()
  const diff = now.getDate() - day + (day === 0 ? -6 : 1) // Monday as week start
  const monday = new Date(now)
  monday.setDate(diff)
  return monday.toISOString().split('T')[0]
}

export async function GET(request: NextRequest) {
  if (!authorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createSupabaseServiceClient()
  const weekStart = getWeekStart()

  let actionsCreated = 0

  // ─── 0. Clean up expired weekly instructions ───────────────────────────────
  await supabase
    .from('copilot_weekly_instructions')
    .update({ is_active: false })
    .eq('is_active', true)
    .lt('expires_at', new Date().toISOString())

  // ─── 1. Find users with expiring pantry items (next 2 days) ────────────────
  const { data: expiringItems } = await supabase
    .from('pantry_items')
    .select('user_id, name, expires_at')
    .lt('expires_at', new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString())
    .gt('expires_at', new Date().toISOString())

  if (expiringItems && expiringItems.length > 0) {
    // Group by user
    const byUser = expiringItems.reduce<Record<string, string[]>>((acc, item) => {
      if (!acc[item.user_id]) acc[item.user_id] = []
      acc[item.user_id].push(item.name)
      return acc
    }, {})

    // Create autonomous actions for each user
    const actions = Object.entries(byUser).map(([userId, items]) => ({
      user_id: userId,
      week_start: weekStart,
      action_type: 'leftover_rescue' as const,
      title: 'Use expiring ingredients',
      body: `${items.slice(0, 3).join(', ')}${items.length > 3 ? ` +${items.length - 3} more` : ''} expiring soon — want a recipe to use them up?`,
      cta_label: 'Get recipe ideas',
      cta_href: '/tonight?source=expiring',
      status: 'proposed' as const,
      priority: 80,
      confidence: 'high' as const,
      source: 'food_os',
      payload: { ingredients: items },
    }))

    const { error } = await supabase
      .from('household_autonomous_actions')
      .upsert(actions, { onConflict: 'user_id,week_start,action_type,title' })

    if (!error) actionsCreated += actions.length
  }

  // ─── 2. Sunday: suggest weekly plan for Plus users without one ─────────────
  const today = new Date()
  if (today.getDay() === 0) {
    const weekStartDate = new Date(today)
    weekStartDate.setDate(today.getDate() - 7)

    // Get active Plus subscribers
    const { data: plusUsers } = await supabase
      .from('subscriptions')
      .select('user_id')
      .eq('status', 'active')

    if (plusUsers && plusUsers.length > 0) {
      const userIds = plusUsers.map((u) => u.user_id)

      // Check who already has a plan this week
      const { data: existingPlans } = await supabase
        .from('meal_plans')
        .select('user_id')
        .in('user_id', userIds)
        .gte('created_at', weekStartDate.toISOString())

      const plannedUserIds = new Set((existingPlans ?? []).map((p) => p.user_id))
      const unplannedUsers = userIds.filter((id) => !plannedUserIds.has(id))

      if (unplannedUsers.length > 0) {
        const planActions = unplannedUsers.map((userId) => ({
          user_id: userId,
          week_start: weekStart,
          action_type: 'grocery_prepare' as const,
          title: 'Plan this week',
          body: "It's Sunday! Ready to plan this week's meals? Generate your plan in one tap.",
          cta_label: 'Generate plan',
          cta_href: '/planner?source=autonomous',
          status: 'proposed' as const,
          priority: 70,
          confidence: 'medium' as const,
          source: 'food_os',
          payload: {},
        }))

        const { error } = await supabase
          .from('household_autonomous_actions')
          .upsert(planActions, { onConflict: 'user_id,week_start,action_type,title' })

        if (!error) actionsCreated += planActions.length
      }
    }
  }

  // ─── 3. Budget rebalance: users who exceeded weekly budget ─────────────────
  const { data: overBudgetUsers } = await supabase
    .from('household_preferences')
    .select('user_id, weekly_budget')
    .gt('weekly_budget', 0)

  if (overBudgetUsers && overBudgetUsers.length > 0) {
    for (const pref of overBudgetUsers) {
      // Check this week's spend
      const { data: weekMeals } = await supabase
        .from('saved_meals')
        .select('meal_data')
        .eq('user_id', pref.user_id)
        .gte('created_at', `${weekStart}T00:00:00.000Z`)

      if (!weekMeals) continue

      const totalSpent = weekMeals.reduce((sum, m) => {
        const cost = (m.meal_data as { estimatedCost?: number })?.estimatedCost ?? 0
        return sum + cost
      }, 0)

      if (totalSpent > pref.weekly_budget * 0.8) {
        const action = {
          user_id: pref.user_id,
          week_start: weekStart,
          action_type: 'budget_rebalance' as const,
          title: 'Budget alert',
          body: `You've used ~$${totalSpent.toFixed(0)} of your $${pref.weekly_budget} weekly budget. Want budget-friendly swaps for remaining meals?`,
          cta_label: 'See budget swaps',
          cta_href: '/planner?budget=low',
          status: 'proposed' as const,
          priority: 60,
          confidence: 'medium' as const,
          source: 'food_os',
          payload: { spent: totalSpent, budget: pref.weekly_budget },
          impact_usd: pref.weekly_budget - totalSpent,
        }

        await supabase
          .from('household_autonomous_actions')
          .upsert([action], { onConflict: 'user_id,week_start,action_type,title' })

        actionsCreated++
      }
    }
  }

  return NextResponse.json({
    success: true,
    actionsCreated,
    timestamp: new Date().toISOString(),
  })
}
