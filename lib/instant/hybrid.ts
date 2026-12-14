import { composition, kitchen } from './combinations'
import { foods, recommend, type Options } from './recommend'
import { generateText, stripJsonFences } from '@/lib/ai/service'
import { createClient } from '@/lib/supabase/server'
import { createSupabaseServiceClient } from '@/lib/supabase/service'
import { FREE_TONIGHT_SWIPE_LIMIT } from '@/lib/paywall/config'
import { isTonightSwapUnlimited, incrementTonightSwapQuota } from '@/lib/paywall/tonight-quota'

async function reserveSwap() {
  const client = await createClient()
  const {
    data: { user },
  } = await client.auth.getUser()
  if (!user) return false
  if (await isTonightSwapUnlimited(client, user.id)) return incrementTonightSwapQuota(client)
  const { data, error } = await createSupabaseServiceClient().rpc('reserve_tonight_swap', {
    p_user_id: user.id,
    p_limit: FREE_TONIGHT_SWIPE_LIMIT,
  })
  return !error && data === true
}

export async function hybrid(
  entries: string[],
  options: Options,
  reserve = reserveSwap,
  generate = generateText,
) {
  const local = recommend(entries, options)
  if (!options.ai || local.unresolved.length) return local
  // A generated composition uses the same stock and methods as the pantry matcher.
  // Skip paid work if no feasible starting combination made the shortlist.
  if (!local.choices.some((d) => d.source === 'pantry')) {
    return { ...local, notice: 'No suitable pantry combination for AI. No Tonight swap was used.' }
  }
  const stock = kitchen(entries, foods)
  const fallback = {
    ...local,
    notice: 'No additional AI dinner was available. Showing the matches we could verify.',
  }
  if (!stock.bases.length || !stock.vegetables.length) return fallback
  try {
    if (!(await reserve()))
      return {
        ...local,
        notice:
          'AI suggestions require a signed-in account and an available Tonight swap. Regular matching is still available.',
      }
    const { text } = await generate({
      task: 'meal-regenerate',
      jsonMode: true,
      maxTokens: 180,
      system:
        'Compose one family recipe. Use only supplied food IDs. Return strict JSON {base, vegetables, method, grain}. Select one base, one to three distinct vegetables, method skillet, salad or tray and grain none or one listed grain. Salad requires canned protein, no grain, no broccoli, zucchini or mushroom. No avocado or cucumber in hot dishes. Tray needs oven, no grain or spinach. Only salad without stove. No other keys.',
      user: JSON.stringify({
        stock,
        people: options.people,
        equipment: options.equipment,
        minutes: options.minutes,
        cuisine: options.cuisine,
        goal: options.goal,
      }),
    })
    const draft = composition.parse(JSON.parse(stripJsonFences(text)))
    const validated = recommend(entries, options, draft)
    return validated.choices.some((d) => d.source === 'ai') ? validated : fallback
  } catch {
    return fallback
  }
}
