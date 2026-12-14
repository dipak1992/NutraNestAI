// Run only with a fresh, disposable local Supabase project. No remote URL is accepted.
import { createClient } from '@supabase/supabase-js'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'

const url = 'http://127.0.0.1:56321'
const anon = process.env.LOCAL_ANON_KEY
if (!anon || process.env.LOCAL_MEAL_TEST !== 'disposable')
  throw Error('A disposable loopback stack is required')
const client = () => createClient(url, anon, { auth: { autoRefreshToken: false, persistSession: false } })
function ok(result, label) {
  if (result.error) throw Error(label + ' ' + (result.error.code ?? result.error.status))
  return result.data
}
const week = '2026-12-14'
const names = ['River', 'Robin']
for (const name of names) {
  const db = client()
  const email = 'meal-' + randomUUID() + '@example.com'
  const password = randomUUID() + 'X7!'
  const { user } = ok(await db.auth.signUp({ email, password }), 'register')
  const user_id = user.id
  const own = { user_id }
  const read = async (db, table, field, value) =>
    ok(await db.from(table).select('*').eq(field, value).single(), table + ' read')
  assert.equal((await read(db, 'profiles', 'id', user_id)).subscription_tier, 'free')
  console.log(name, 'registered with free profile')
  const household = ok(
    await db.from('households').insert({ owner_user_id: user_id, name }).select().single(),
    'household',
  )
  const household_id = household.id
  const rows = {
    household_members: { ...own, household_id, member_name: name, first_name: name, role: 'adult' },
    user_dietary_preferences: { ...own, eating_style: 'vegetarian', allergies: ['dairy'] },
    pantry_items: { ...own, name: 'tofu', quantity: 300, unit: 'g' },
    saved_meals: {
      ...own,
      slug: randomUUID(),
      title: 'Tofu and carrots',
      meal_data: { servings: 2 },
      is_public: false,
    },
    household_memory_items: {
      ...own,
      memory_type: 'like',
      subject: 'Dinner',
      normalized_subject: 'dinner',
      details: { plates: [1, 0.75] },
    },
    weekly_plans: {
      ...own,
      week_of: week,
      planner_payload: { dinner: 'Tofu' },
      grocery_list: { weekStart: week, items: [{ name: 'carrot', quantity: 2 }] },
    },
  }
  for (const [table, row] of Object.entries(rows)) ok(await db.from(table).insert(row), table + ' insert')
  ok(await db.auth.refreshSession(), 'refresh')
  assert.equal(ok(await db.auth.getUser(), 'current account').user.id, user_id)
  ok(await db.auth.signOut(), 'logout')
  assert.equal((await db.auth.getSession()).data.session, null)
  const again = client()
  ok(await again.auth.signInWithPassword({ email, password }), 'login')
  assert.equal((await read(again, 'households', 'id', household_id)).name, name)
  for (const [table, row] of Object.entries(rows)) {
    const saved = await read(again, table, 'user_id', user_id)
    for (const [key, value] of Object.entries(row)) assert.deepEqual(saved[key], value, table + '.' + key)
  }
  console.log(
    name,
    'household, member, dietary, pantry, favorite, memory, plan and grocery values persisted through refresh, logout and sign-in',
  )
  ok(await again.auth.signOut(), 'logout')
}
