import { createClient } from '@/lib/supabase/server'

const DEDUP_WINDOW_DAYS = 7

/**
 * Get recently suggested meal IDs for a user (last 7 days)
 * to avoid repeating the same suggestions
 */
export async function getRecentMealIds(userId: string): Promise<string[]> {
  const supabase = await createClient()
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - DEDUP_WINDOW_DAYS)

  const { data } = await supabase
    .from('meal_suggestions_log')
    .select('meal_id')
    .eq('user_id', userId)
    .gte('created_at', cutoff.toISOString())
    .order('created_at', { ascending: false })
    .limit(21) // 3 per day * 7 days

  return (data ?? []).map(row => row.meal_id)
}

/**
 * Log a meal suggestion to prevent future repeats
 */
export async function logMealSuggestion(userId: string, mealId: string, source: string): Promise<void> {
  const supabase = await createClient()

  await supabase
    .from('meal_suggestions_log')
    .insert({
      user_id: userId,
      meal_id: mealId,
      source, // 'tonight', 'cook', 'autopilot'
      created_at: new Date().toISOString(),
    })
    .then(() => {}) // fire and forget
}
