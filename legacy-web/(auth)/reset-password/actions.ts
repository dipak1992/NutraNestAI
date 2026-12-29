'use server'

import { createClient } from '@/lib/supabase/server'
import { schema } from './schema'

export async function updatePassword(input: unknown) {
  const parsed = schema.safeParse(input)
  if (!parsed.success) return { ok: false }
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) return { ok: false }
  const updated = await supabase.auth.updateUser({ password: parsed.data.password })
  return { ok: !updated.error }
}
