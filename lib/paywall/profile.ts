import type { createClient } from '@/lib/supabase/server'
import { normalizeTier } from './config'

type Client = Awaited<ReturnType<typeof createClient>>
type Profile = {
  subscription_tier?: string
  plan?: string
  bonus_days?: number
  temp_pro_until?: string
  full_name?: string
  created_at?: string
  onboarding_completed?: boolean
  has_completed_onboarding?: boolean
  onboarding_complete?: boolean
}

// Old and new projects have different optional profile columns. Never treat a
// failed read as permission to create or overwrite the subscription profile.
export async function accountProfile(client: Client, userId: string) {
  const { data, error } = await client.from('profiles').select('*').eq('id', userId).maybeSingle()
  if (error) throw new Error('Could not load account preferences')
  const row = data as Profile | null
  const tier = normalizeTier(row?.subscription_tier) === 'pro' ? 'pro' : normalizeTier(row?.plan)
  return {
    exists: !!row,
    tier,
    bonusDays: row?.bonus_days ?? 0,
    tempProUntil: row?.temp_pro_until ?? null,
    paid: tier === 'pro' || Boolean(row?.temp_pro_until && new Date(row.temp_pro_until) > new Date()),
    name: row?.full_name,
    created: row?.created_at,
    onboarded: row?.has_completed_onboarding ?? row?.onboarding_completed ?? row?.onboarding_complete,
    onboardingField:
      row && 'has_completed_onboarding' in row
        ? 'has_completed_onboarding'
        : row && 'onboarding_complete' in row
          ? 'onboarding_complete'
          : 'onboarding_completed',
  }
}
