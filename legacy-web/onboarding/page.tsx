import {accountProfile} from '@/lib/paywall/profile'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { OnboardingClient } from './onboarding-client'

export const metadata = {
  title: 'Get started — MealEase',
  description: 'Set up your household preferences in under 2 minutes.',
}

export default async function OnboardingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  // If already onboarded, skip to dashboard
  if ((await accountProfile(supabase,user.id)).onboarded) redirect('/dashboard')

  return <OnboardingClient />
}
