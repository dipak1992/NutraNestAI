import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { generateSlug } from '@/lib/content/types'
import type { SmartMealResult } from '@/lib/engine/types'
import type { MealPillar } from '@/lib/recipes/canonical'

// Migration 001 stores optional metadata in meal_data. Newer installations
// may also maintain indexed columns. Only retry a definite missing-column error.
function missingColumn(error: { code: string } | null) {
  return error?.code === '42703' || error?.code === 'PGRST204'
}

export async function GET() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const list = (extended: boolean) => {
    const meals = supabase.from('saved_meals')
    const query = extended
      ? meals.select('id, slug, title, description, cuisine_type, meal_data, pillar_source, is_public, created_at')
      : meals.select('id, slug, title, description, cuisine_type, meal_data, is_public, created_at')
    return query.eq('user_id', user.id).order('created_at', { ascending: false })
  }

  const result = await list(true)
  const { data, error } = missingColumn(result.error) ? await list(false) : result
  if (error) return NextResponse.json({ error: 'Could not load saved meals' }, { status: 503 })
  return NextResponse.json({
    meals: (data ?? []).map((row) => ({
      ...row,
      pillar_source:
        ('pillar_source' in row ? row.pillar_source : null) ??
        (row.meal_data as { pillar_source?: MealPillar } | null)?.pillar_source ??
        null,
      meal_data: undefined,
    })),
  })
}

export async function POST(req: Request) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = (await req.json().catch(() => null)) as { meal?: SmartMealResult; source?: MealPillar }
  const meal = body?.meal
  const source = body?.source ?? 'tonight'

  if (typeof meal?.id !== 'string' || !meal.id || typeof meal.title !== 'string' || !meal.title.trim()) {
    return NextResponse.json({ error: 'Invalid meal data' }, { status: 400 })
  }

  const slug = generateSlug(meal.title)
  const storedMeal = {
    ...meal,
    pillar_source: source,
    saved_at: new Date().toISOString(),
    grocery_data: meal.shoppingList ?? [],
    cost_estimate: meal.estimatedCost ?? null,
  }

  const base = {
    user_id: user.id,
    slug,
    title: meal.title,
    description: meal.description ?? null,
    cuisine_type: meal.cuisineType ?? null,
    meal_data: storedMeal,
    is_public: false,
  }
  const insert = (extended: boolean) =>
    supabase
      .from('saved_meals')
      .insert(
        extended
          ? {
              ...base,
              pillar_source: source,
              tags: meal.tags ?? [],
              image_url: meal.imageUrl ?? null,
              cost_estimate: storedMeal.cost_estimate,
              grocery_data: storedMeal.grocery_data,
            }
          : base,
      )
      .select('id, slug')
      .single()
  const result = await insert(true)
  const { data, error } = missingColumn(result.error) ? await insert(false) : result
  if (error || !data) return NextResponse.json({ error: 'Could not save this meal' }, { status: 503 })
  return NextResponse.json({ id: data.id, slug: data.slug }, { status: 201 })
}
