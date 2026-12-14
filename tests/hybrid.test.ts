import { test } from 'node:test'
import assert from 'node:assert/strict'
import { recommend, type Options } from '@/lib/instant/recommend'
import { hybrid } from '@/lib/instant/hybrid'
import { MEAL_DATABASE } from '@/lib/engine/meals'
import { enforceTonightSwapQuota } from '@/lib/paywall/tonight-quota'
import { detectionSchema } from '@/lib/scan/vision-schemas'
import { validateScanImageStrict } from '@/lib/scan/upload-validation'
import { onSignal } from '@/lib/learning/learn'
import { requiresAccount } from '@/lib/supabase/middleware'
import { accountProfile } from '@/lib/paywall/profile'
import { portionPlan } from '@/lib/instant/portions'
import { dinnerMemory } from '@/lib/instant/memory'
import { getFeatures } from '@/lib/pillars/config'
import { addGroceryItem } from '@/lib/planner/custom-item'

const opts: Options = { people: 2, minutes: 30, avoid: [], equipment: 'stove', only: true, separate: true }
const bowl = ['300g tofu', '200g broccoli', '2 carrots', '1.5 cups cooked quinoa']
test('vegetarian dinner scales and never assumes uncooked grains or available oil', () => {
  const [d] = recommend(bowl, { ...opts, avoid: ['vegetarian'] }).choices
  assert.equal(d.source, 'pantry')
  assert.ok(d.needs.every((n) => n.status === 'have'))
  assert.equal(d.meal.prepTime + d.meal.cookTime, d.meal.totalTime)
  assert.equal(d.needs.find((i) => i.name === 'tofu')?.amount, 300)
  assert.equal(d.needs.find((i) => i.name === 'cooked quinoa')?.amount, 1.5)
  assert.equal(recommend(bowl, { ...opts, avoid: ['soy'] }).choices.length, 0)
  assert.equal(recommend(bowl, { ...opts, people: 6 }).choices.length, 0)
  assert.equal(
    recommend([...bowl.slice(0, 3), 'quinoa'], opts).choices.some((d) => d.meal.id.includes('quinoa')),
    false,
  )
})
test('no stove, unknown stock, forbidden allergens and time limits', () => {
  const items = ['canned black beans', 'avocado', 'tomato']
  const onlyCold = { ...opts, equipment: 'none' as const, minutes: 10, avoid: ['vegan', 'gluten-free'] }
  const [d] = recommend(items, onlyCold).choices
  assert.equal(d.meal.cookTime, 0)
  assert.ok(d.needs.every((n) => n.status === 'check'))
  assert.equal(recommend(items, { ...onlyCold, minutes: 4 }).choices.length, 0)
  assert.equal(recommend(items, { ...onlyCold, avoid: ['legumes'] }).choices.length, 0)
  assert.equal(recommend(['dry lentils', 'tomato'], opts).choices.length, 0)
})
test('existing family catalog matches, keeps missing staples explicit, and respects equipment', () => {
  for (const id of ['beef-taco-bowl', 'sheet-pan-sausage-veg', 'baked-mac-cheese']) {
    const meal = MEAL_DATABASE.find((m) => m.id === id)!
    const ingredients = meal.ingredients.map((i) => i.name)
    const options = { ...opts, people: meal.servings, minutes: 0, equipment: 'oven' as const }
    const match = recommend(ingredients, options).choices.find((d) => d.meal.id === id)
    assert.ok(match, id)
    assert.equal(match.kcal, null)
    assert.ok(!recommend(ingredients.slice(1), options).choices.some((d) => d.meal.id === id))
    assert.ok(
      !recommend(ingredients, { ...options, equipment: 'none' }).choices.some((d) => d.meal.id === id),
    )
  }
})
test('cuisine breaks ties without overriding time or dietary needs', () => {
  const items = ['eggs', 'cheddar', 'spinach', 'tomatoes', 'pasta', 'olive oil']
  const options = { ...opts, cuisine: 'italian' }
  assert.equal(recommend(items, options).choices[0].meal.id, 'penne')
  assert.equal(recommend(items, { ...options, minutes: 15 }).choices[0].meal.id, 'fold')
  assert.equal(recommend(items, { ...options, avoid: ['wheat'] }).choices[0].meal.id, 'fold')
})
test('AI must pass stock, diet, quantity, structured output and quota checks', async () => {
  const ai = { ...opts, ai: true }
  const generate = async () => ({
    provider: 'openai' as const,
    model: 'fixture',
    text: JSON.stringify({ base: 'tofu', vegetables: ['carrot'], method: 'skillet', grain: 'quinoa' }),
  })
  const allow = async () => true
  assert.equal((await hybrid(bowl, ai, allow, generate)).choices[0].source, 'ai')
  for (const input of [bowl.slice(0, 2), ['100 g tofu', '2 carrots', '2 cups cooked quinoa']]) {
    assert.ok(!(await hybrid(input, ai, allow, generate)).choices.some((d) => d.source === 'ai'))
  }
  assert.equal((await hybrid(bowl, { ...ai, avoid: ['soy'] }, allow, generate)).choices.length, 0)
  let calls = 0
  const failed = async () => {
    calls++
    throw Error('offline')
  }
  const expected = recommend(bowl, ai).choices
  assert.deepEqual((await hybrid(bowl, ai, async () => false, failed)).choices, expected)
  assert.equal(calls, 0)
  assert.deepEqual((await hybrid(bowl, ai, allow, failed)).choices, expected)
  assert.equal(calls, 1)
  assert.deepEqual(
    (await hybrid(bowl, ai, allow, async () => ({ ...(await generate()), text: '{}' }))).choices,
    expected,
  )
})
test('free account swap limit and paid entitlement retain existing behavior', async () => {
  for (const tier of ['free', 'pro']) {
    const query = {
      select() {
        return this
      },
      eq() {
        return this
      },
      async maybeSingle() {
        return { data: { subscription_tier: tier, usage_count: 100 } }
      },
    }
    const response = await enforceTonightSwapQuota(
      { from: () => query } as unknown as Parameters<typeof enforceTonightSwapQuota>[0],
      'fixture',
    )
    assert.equal(response?.status ?? 200, tier === 'free' ? 402 : 200)
  }
})

test('photo estimates stay separate from confirmed amounts and invalid files are rejected', async () => {
  const raw = { name: 'tofu', confidence: 0.52, estimate: '500g' }
  assert.equal(detectionSchema.parse({ ingredients: [raw] }).ingredients[0].name, 'tofu')
  assert.equal(detectionSchema.safeParse({ ingredients: [{ ...raw, name: '500g tofu' }] }).success, false)
  assert.equal(detectionSchema.safeParse({ ingredients: [{ ...raw, confidence: 2 }] }).success, false)
  assert.equal(
    (await validateScanImageStrict(new File(['bad'], 'fixture.png', { type: 'image/png' })))?.status,
    415,
  )
})
test('household cooking history writes the account signal and reads its snapshot on repeat', async () => {
  const rows: Record<string, unknown>[] = []
  let snapshot: Record<string, unknown> | undefined
  const client = {
    from(table: string) {
      return {
        insert(row: Record<string, unknown>) {
          assert.equal(table, 'meal_signals')
          rows.push(row)
          return { error: null }
        },
        select() {
          return this
        },
        eq() {
          return this
        },
        maybeSingle() {
          return { data: snapshot }
        },
        upsert(row: Record<string, unknown>) {
          assert.equal(table, 'user_preference_snapshot')
          snapshot = row
          return { error: null }
        },
      }
    },
  }
  const cook = () =>
    onSignal(client as unknown as Parameters<typeof onSignal>[0], {
      userId: 'synthetic',
      mealId: 'penne',
      signal: 'cooked',
      context: { cuisineType: 'italian' },
    })
  await cook()
  const first = JSON.stringify(snapshot?.snapshot)
  await cook()
  assert.equal(rows.length, 2)
  assert.equal(rows[1].user_id, 'synthetic')
  assert.equal(snapshot?.user_id, 'synthetic')
  assert.notEqual(JSON.stringify(snapshot?.snapshot), first)
})

test('public meals, meal prep and upgrade remain accessible separately from account pages', () => {
  for (const path of ['/meals', '/meals/pasta', '/meal-prep-app', '/upgrade', '/login'])
    assert.equal(requiresAccount(path), false, path)
  for (const path of ['/dashboard', '/meal/123', '/planner', '/settings', '/dashboard/cook', '/family'])
    assert.equal(requiresAccount(path), true, path)
})

test('profile variants distinguish Plus, temporary access, old onboarding fields and read failures', async () => {
  const read = (data: Record<string, unknown> | null, error = false) => {
    const query = {
      select() {
        return this
      },
      eq() {
        return this
      },
      maybeSingle() {
        return { data, error }
      },
    }
    return accountProfile({ from: () => query } as unknown as Parameters<typeof accountProfile>[0], 'fixture')
  }
  assert.equal((await read({ plan: 'plus', onboarding_completed: true })).paid, true)
  assert.equal((await read({ subscription_tier: 'free', temp_pro_until: '2099-04-01' })).paid, true)
  assert.equal((await read({ subscription_tier: 'free', temp_pro_until: '2001-04-01' })).paid, false)
  assert.equal((await read({ onboarding_completed: true })).onboarded, true)
  assert.equal((await read({ has_completed_onboarding: false })).onboardingField, 'has_completed_onboarding')
  await assert.rejects(read(null, true), /account preferences/)
})

test('portions, nutrition and reserved shares account for the entire batch plus one topping', () => {
  const d = recommend(['5 eggs', '60g spinach', '50g cheddar'], opts).choices[0]
  const { plates, remaining } = portionPlan(d, [0.75, 1], true)
  const all = [...plates, remaining]
  assert.equal(remaining.factor, 0.25)
  assert.equal(
    all.reduce((total, p) => total + p.kcal!, 0),
    d.kcal! * 2 + 72,
  )
  assert.equal(
    all.reduce((total, p) => total + p.ingredients.find((i) => i.name === 'fresh spinach')!.amount, 0),
    60,
  )
  assert.throws(() => portionPlan(d, [1, 1.5], true))
})
test('leftover chicken is distinct from raw, respects exclusions and needs reheating', () => {
  const items = ['240g cooked chicken breast', '2 carrots', '2 cups cooked rice']
  const [d] = recommend(items, opts).choices
  assert.ok(d.meal.steps.some((s) => s.includes('165°F')))
  assert.ok(d.needs.every((n) => n.status === 'have'))
  assert.equal(recommend(items, { ...opts, avoid: ['vegetarian'] }).choices.length, 0)
  assert.equal(recommend(items, { ...opts, avoid: ['chicken breast'] }).choices.length, 0)
  assert.equal(recommend(items, { ...opts, equipment: 'none' }).choices.length, 0)
})
test('memory accepts supported plate choices and respects account features', () => {
  const entry = {
    id: 'a',
    title: 'Dinner',
    plates: [1, 0.75],
    extra: false,
    spicy: false,
    soft: false,
    separate: true,
  }
  assert.deepEqual(dinnerMemory.parse(entry), entry)
  assert.equal(dinnerMemory.safeParse({ ...entry, plates: [0] }).success, false)
  for (const feature of ['householdMemory', 'pantryMeals', 'smartLeftovers'] as const) {
    assert.equal(getFeatures('free')[feature], false)
    assert.equal(getFeatures('pro')[feature], true)
  }
})
test('merge only matching outstanding grocery amounts and preserve existing checked lines', () => {
  const week = '2026-12-07'
  const item = { name: 'Carrots', unit: 'g', quantity: 50, category: 'other' }
  const original = addGroceryItem(null, week, 'standard', item)
  const merged = addGroceryItem(original, week, 'standard', { ...item, name: ' carrots ' })
  assert.equal(merged.items[0].quantity, 100)
  assert.equal(original.items[0].quantity, 50)
  merged.items[0].isChecked = true
  const result = addGroceryItem(merged, week, 'standard', item)
  assert.deepEqual(
    result.items.map((i) => [i.isChecked, i.quantity]),
    [
      [true, 100],
      [false, 50],
    ],
  )
  assert.equal(addGroceryItem(original, week, 'standard', { ...item, unit: 'lb' }).items.length, 2)
})
