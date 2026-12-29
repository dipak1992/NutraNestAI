import { createClient } from '@/lib/supabase/server'
import { accountProfile } from '@/lib/paywall/profile'
import { getFeatures } from '@/lib/pillars/config'
import { memorySubject, dinnerMemory } from '@/lib/instant/memory'
import { normalizeMemorySubject, saveHouseholdMemory } from '@/lib/ai/stateful-memory'

export async function POST(req: Request) {
  const db = await createClient()
  const {
    data: { user },
  } = await db.auth.getUser()
  if (!user) return Response.json({ error: 'Sign in required' }, { status: 401 })
  const parsed = dinnerMemory.nullable().safeParse(await req.json().catch(() => undefined))
  if (!parsed.success) return Response.json({ error: 'Invalid dinner version' }, { status: 400 })
  try {
    if (parsed.data === null) {
      const { error } = await db
        .from('household_memory_items')
        .delete()
        .eq('user_id', user.id)
        .eq('memory_type', 'like')
        .eq('normalized_subject', normalizeMemorySubject(memorySubject))
        .eq('source', 'instant')
      if (error) throw error
    } else {
      const profile = await accountProfile(db, user.id)
      if (!getFeatures(profile.paid ? 'pro' : 'free').householdMemory)
        return Response.json({ error: 'Household Memory requires Plus' }, { status: 402 })
      await saveHouseholdMemory(db, user.id, {
        subject: memorySubject,
        memoryType: 'like',
        details: parsed.data,
        source: 'instant',
      })
    }
    return Response.json({ ok: true })
  } catch {
    return Response.json({ error: 'Could not update Household Memory' }, { status: 503 })
  }
}
