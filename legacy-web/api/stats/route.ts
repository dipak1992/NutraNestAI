import { NextResponse } from 'next/server'
import { createSupabaseServiceClient } from '@/lib/supabase/service'

export const revalidate = 3600 // 1 hour

const FALLBACK = { users: 500, mealsSuggested: 12000, families: 200 }

export async function GET() {
  try {
    const supabase = createSupabaseServiceClient()

    const [usersResult, mealsResult, familiesResult] = await Promise.all([
      supabase.from('profiles').select('*', { count: 'exact', head: true }),
      supabase.from('meal_suggestions_log').select('*', { count: 'exact', head: true }),
      supabase.from('family_members').select('*', { count: 'exact', head: true }),
    ])

    const users = usersResult.count ?? FALLBACK.users
    const mealsSuggested = mealsResult.count ?? FALLBACK.mealsSuggested
    const families = familiesResult.count ?? FALLBACK.families

    return NextResponse.json({ users, mealsSuggested, families })
  } catch {
    return NextResponse.json(FALLBACK)
  }
}
