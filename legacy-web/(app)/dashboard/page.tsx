import { dinnerMemory, memorySubject, type DinnerMemory } from '@/lib/instant/memory'
import { normalizeMemorySubject } from '@/lib/ai/stateful-memory'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getHouseholdForUser } from '@/lib/family/service'
import { NewDashboardClient } from './new-dashboard-client'
import { getDashboardPayload } from '@/legacy-web/api/dashboard/route'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Dashboard – MealEase' }

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const [payload, preferences] = await Promise.all([
    getDashboardPayload(user.id, user),
    supabase
      .from('user_dietary_preferences')
      .select('allergies, avoid_foods, eating_style, cuisine_love, goals')
      .eq('user_id', user.id)
      .maybeSingle(),
  ])
  const prefs = preferences.data
  const limits: string[] = [...(prefs?.allergies ?? []), ...(prefs?.avoid_foods ?? [])]
  if (prefs?.eating_style && !['omnivore', 'custom'].includes(prefs.eating_style))
    limits.push(prefs.eating_style)
  let size = payload.household.memberCount || 1
  let cuisines: string[] = prefs?.cuisine_love ?? []
  let highProtein = Boolean(prefs?.goals?.includes('high_protein'))
  let favorite: DinnerMemory | undefined
  let picky = false
  let incomplete = Boolean(preferences.error)
  if (payload.user.plan === 'plus') {
    try {
      const { data: defaults, error } = await supabase
        .from('household_preferences')
        .select('household_size,dietary_restrictions,cuisine_preferences,family_mode_enabled')
        .eq('user_id', user.id)
        .maybeSingle()
      if (error) incomplete = true
      if (defaults) {
        if (Number.isInteger(defaults.household_size)) size = Math.max(size, defaults.household_size)
        picky = Boolean(defaults.family_mode_enabled)
        if (Array.isArray(defaults.cuisine_preferences))
          cuisines = [...cuisines, ...defaults.cuisine_preferences]
        if (Array.isArray(defaults.dietary_restrictions))
          for (const diet of defaults.dietary_restrictions) {
            if (diet === 'high_protein') highProtein = true
            else if (diet === 'mediterranean') cuisines.push(diet)
            else if (typeof diet === 'string') limits.push(diet)
          }
      }
      const household = await getHouseholdForUser(supabase, user.id)
      if (household) {
        const members = await supabase
          .from('household_members')
          .select('allergies_json,dietary_type,picky_eater_level')
          .eq('household_id', household.id)
        if (members.error) throw members.error
        for (const member of members.data) {
          if (Array.isArray(member.allergies_json))
            limits.push(...member.allergies_json.filter((v: unknown) => typeof v === 'string'))
          if (member.dietary_type && !['omnivore', 'none'].includes(member.dietary_type))
            limits.push(member.dietary_type)
          if (member.picky_eater_level >= 2) picky = true
        }
      }
    } catch {
      incomplete = true
    }
    try {
      const { data, error } = await supabase
        .from('household_memory_items')
        .select('details')
        .eq('user_id', user.id)
        .eq('source', 'instant')
        .eq('memory_type', 'like')
        .eq('normalized_subject', normalizeMemorySubject(memorySubject))
        .or('expires_at.is.null,expires_at.gt.' + new Date().toISOString())
        .maybeSingle()
      if (error) incomplete = true
      favorite = dinnerMemory.safeParse(data?.details).data
    } catch {
      incomplete = true
    }
  }

  return (
    <NewDashboardClient
      initial={payload}
      favorite={favorite}
      defaultCuisine={cuisines
        .filter((v) => typeof v === 'string')
        .map((v) => v.toLowerCase())
        .find((v) =>
          ['asian', 'italian', 'mexican', 'mediterranean', 'indian', 'american', 'nepali'].includes(v),
        )}
      highProtein={highProtein}
      size={size}
      limits={Array.from(new Set(limits))}
      picky={picky}
      incomplete={incomplete}
    />
  )
}
