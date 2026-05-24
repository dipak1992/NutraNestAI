import { createClient } from '@/lib/supabase/server'

export interface ProactiveNudge {
  id: string
  type: 'expiring_pantry' | 'no_plan' | 'budget_alert' | 'streak' | 'new_feature' | 'seasonal'
  title: string
  body: string
  cta_label: string
  cta_href: string
  priority: number // 1-10, higher = more important
  dismissible: boolean
}

/**
 * Generate contextual nudges based on user's current state
 */
export async function generateProactiveNudges(userId: string): Promise<ProactiveNudge[]> {
  const supabase = await createClient()
  const nudges: ProactiveNudge[] = []
  const now = new Date()
  const dayOfWeek = now.getDay() // 0=Sun, 6=Sat

  // 1. Check for expiring pantry items
  const twoDaysFromNow = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000)
  const { data: expiringItems } = await supabase
    .from('pantry_items')
    .select('name')
    .eq('user_id', userId)
    .lt('expires_at', twoDaysFromNow.toISOString())
    .gt('expires_at', now.toISOString())
    .limit(5)

  if (expiringItems && expiringItems.length > 0) {
    const itemNames = expiringItems.map(i => i.name).slice(0, 3).join(', ')
    nudges.push({
      id: 'expiring-pantry',
      type: 'expiring_pantry',
      title: '🥬 Use it or lose it',
      body: `${itemNames} expiring soon. Want a recipe to use them up?`,
      cta_label: 'Get a recipe',
      cta_href: '/dashboard/cook',
      priority: 8,
      dismissible: true,
    })
  }

  // 2. Sunday: no plan yet
  if (dayOfWeek === 0) {
    const weekStart = new Date(now)
    weekStart.setDate(now.getDate() - now.getDay())

    const { data: plans } = await supabase
      .from('meal_plans')
      .select('id')
      .eq('user_id', userId)
      .gte('created_at', weekStart.toISOString())
      .limit(1)

    if (!plans || plans.length === 0) {
      nudges.push({
        id: 'no-plan-sunday',
        type: 'no_plan',
        title: '📅 Plan your week',
        body: "It's Sunday! Generate this week's meal plan in one tap.",
        cta_label: 'Generate plan',
        cta_href: '/dashboard/plan',
        priority: 9,
        dismissible: true,
      })
    }
  }

  // 3. Weekday 4-7pm: dinner time nudge
  const hour = now.getHours()
  if (dayOfWeek >= 1 && dayOfWeek <= 5 && hour >= 16 && hour <= 19) {
    nudges.push({
      id: 'dinner-time',
      type: 'seasonal',
      title: '🌙 Dinner time',
      body: "Need tonight's suggestion? I've got one ready based on what's in your kitchen.",
      cta_label: "What's for dinner?",
      cta_href: '/dashboard/tonight',
      priority: 7,
      dismissible: true,
    })
  }

  // 4. Budget alert (if over 80%)
  const { data: budget } = await supabase
    .from('budgets')
    .select('weekly_limit, spent_this_week')
    .eq('user_id', userId)
    .maybeSingle()

  if (budget && budget.weekly_limit && budget.spent_this_week) {
    const percentUsed = (budget.spent_this_week / budget.weekly_limit) * 100
    if (percentUsed >= 80) {
      nudges.push({
        id: 'budget-alert',
        type: 'budget_alert',
        title: '💰 Budget heads up',
        body: `You've used ${Math.round(percentUsed)}% of your weekly grocery budget.`,
        cta_label: 'See budget-friendly meals',
        cta_href: '/dashboard/tonight',
        priority: 6,
        dismissible: true,
      })
    }
  }

  // Sort by priority (highest first)
  return nudges.sort((a, b) => b.priority - a.priority).slice(0, 3) // Max 3 nudges
}
