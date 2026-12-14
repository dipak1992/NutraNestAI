import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeUnit, toGrams } from '@/lib/budget/units'
import { matchPantryMeals } from '@/lib/engine/decide'
import { buildSafetyNotes, detectAllergens } from '@/lib/safety/allergen-detector'
import { applyPrefsToEngineRequest, DEFAULT_PREFS } from '@/lib/meal-engine/preferences-types'
import { aiGeneratedPlanSchema } from '@/lib/ai/schemas'
import { isProTier } from '@/lib/paywall/config'
import { mapPriceIdToTier } from '@/lib/paywall/stripe-mapping'

test('weight aliases preserve price units and unknown quantities remain unknown', () => {
  assert.equal(normalizeUnit('  Pounds '), 'lb')
  assert.equal(toGrams(1.5, 'kg'), 1500)
  assert.equal(toGrams(1, 'unspecified'), null)
})

test('pantry ignores blank terms and limits actual matches', () => {
  const request = { household: { adultsCount: 2, kidsCount: 0, toddlersCount: 0, babiesCount: 0 } }
  assert.deepEqual(matchPantryMeals([' '], request), [])
  assert.equal(matchPantryMeals([' Rice '], request, null, 1).length, 1)
})

test('preferences preserve existing household constraints without duplicates', () => {
  const input = { allergies: ['soy'], dietaryRestrictions: ['vegetarian'] }
  const result = applyPrefsToEngineRequest(input, {
    ...DEFAULT_PREFS, user_id: 'fixture', updated_at: '', eating_style: 'vegetarian',
    avoid_foods: ['pork'], allergies: ['soy', 'eggs'],
  })
  assert.deepEqual(result.allergies, ['soy', 'eggs'])
  assert.deepEqual(result.dietaryRestrictions, ['vegetarian', 'avoid_pork'])
  assert.deepEqual(input.allergies, ['soy'])
})

test('household warnings take priority and respect preference vocabulary', () => {
  const notes = buildSafetyNotes({ ingredients: ['tahini', 'PEANUT butter'], householdAllergies: ['peanuts'] })
  assert.match(notes[0], /^Household allergy alert: .*peanut/)
  assert.deepEqual(detectAllergens(['eggplant']), [])
})

test('weekly plan accepts the sample and rejects invalid meal and grocery estimates', () => {
  const meal = {
    meal_type: 'dinner', title: 'Beans', description: 'Fixture', base_ingredients: [],
    base_instructions: [], prep_time: 5, cook_time: 10, estimated_cost: 3, tags: [],
    allergy_notes: {}, safety_notes: [], leftover_notes: null, lunchbox_notes: null, member_variations: [],
  }
  const plan = {
    week_start: '2026-01-05', week_end: '2026-01-11',
    days: [{ day_of_week: 0, date: '2026-01-05', meals: [meal] }],
    grocery_list: { items: [], estimated_total: 3 },
    insights: {
      shared_meals_count: 1, school_lunches_ready: 0, ingredient_overlap_wins: [],
      estimated_grocery_savings: 0, picky_eater_adaptations: 0, high_protein_meals: 0,
      low_sodium_meals: 0, allergy_safe_count: 0, leftover_conversions: 0, avg_prep_time: 5,
    },
  }
  assert.equal(aiGeneratedPlanSchema.safeParse(plan).success, true)
  plan.days[0].meals[0].cook_time = -1
  plan.grocery_list.estimated_total = -5
  const result = aiGeneratedPlanSchema.safeParse(plan)
  assert.deepEqual(result.error?.issues.map(issue => issue.path.at(-1)), ['cook_time', 'estimated_total'])
})

test('existing Plus alias and free default remain stable', () => {
  assert.deepEqual(['plus', 'pro', 'free', null, 'unknown'].map(isProTier), [true, true, false, false, false])
})

test('configured Stripe price IDs distinguish billing intervals', t => {
  const keys = ['STRIPE_PRICE_PRO_MONTHLY', 'STRIPE_PRICE_PRO_YEARLY', 'STRIPE_PLUS_PRICE_ID']
  for (const key of keys) {
    const previous = process.env[key]
    t.after(() => {
      if (previous === undefined) delete process.env[key]
      else process.env[key] = previous
    })
  }
  process.env.STRIPE_PRICE_PRO_MONTHLY = 'fixture-month'
  process.env.STRIPE_PRICE_PRO_YEARLY = 'fixture-year'
  assert.equal(mapPriceIdToTier('fixture-month')?.interval, 'monthly')
  assert.equal(mapPriceIdToTier('fixture-year')?.interval, 'yearly')
  process.env.STRIPE_PLUS_PRICE_ID = 'fixture-plus'
  delete process.env.STRIPE_PRICE_PRO_MONTHLY
  delete process.env.STRIPE_PRICE_PRO_YEARLY
  assert.equal(mapPriceIdToTier('fixture-plus')?.interval, 'monthly')
  assert.equal(mapPriceIdToTier(undefined), null)
})
