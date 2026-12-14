import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getHouseholdForUser } from '@/lib/family/service'
import { NewDashboardClient } from './new-dashboard-client'
import { getDashboardPayload } from '@/app/api/dashboard/route'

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
      .select('allergies, avoid_foods, eating_style')
      .eq('user_id', user.id)
      .maybeSingle(),
  ])
  const prefs = preferences.data
  const limits: string[] = [...(prefs?.allergies ?? []), ...(prefs?.avoid_foods ?? [])]
  if (prefs?.eating_style && !['omnivore', 'custom'].includes(prefs.eating_style))
    limits.push(prefs.eating_style)
  let picky = false
  let incomplete = Boolean(preferences.error)
  if (payload.user.plan === 'plus') {
    try {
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
  }

  return (
    <NewDashboardClient
      initial={payload}
      limits={Array.from(new Set(limits))}
      picky={picky}
      incomplete={incomplete}
    />
  )
}
