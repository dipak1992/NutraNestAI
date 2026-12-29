import test from 'node:test'
import assert from 'node:assert/strict'
import { parseEntry, parseItem, sameFood } from '@/lib/instant/ingredients'
import { recommend, type Options } from '@/lib/instant/recommend'
import { generateSmartMeal, NoMatchingMeal } from '@/lib/engine/engine'
import { POST } from '@/legacy-web/api/start-plan/route'
import { NextRequest } from 'next/server'
const sample = ['eggs', 'spinach', 'cheddar cheese', 'rice', 'chicken breast', 'bell pepper']
const opts: Options = {
  people: 3,
  minutes: 20,
  only: true,
  avoid: [],
  equipment: 'stove',
  separate: true,
  goal: 'picky',
}
test('picky family regression through the original API', async () => {
  const response = await POST(
    new NextRequest('http://localhost/api/start-plan', {
      method: 'POST',
      body: JSON.stringify({ householdSize: 3, goal: 'picky', pantryItems: sample }),
    }),
  )
  assert.equal(response.status, 200)
  const { meal, groceryList } = await response.json()
  assert.equal(meal.servings, 3)
  assert.equal(meal.id, 'fold')
  assert.ok(meal.totalTime <= 20)
  assert.equal(groceryList.items.length, 0)
  assert.match(meal.description, /quantities/)
  assert.match(meal.steps[1], /side/)
})
test('preparation and identity are not inferred from substrings', () => {
  for (const [a, b] of [
    ['rice', 'rice vinegar'],
    ['egg', 'eggplant'],
    ['milk', 'coconut milk'],
    ['chicken', 'chicken broth'],
    ['chicken', 'chicken stock'],
    ['garlic', 'garlic bread'],
    ['butter', 'peanut butter'],
    ['cooked rice', 'dry rice'],
    ['rice', 'cooked rice'],
    ['fresh spinach', 'frozen spinach'],
  ])
    assert.equal(sameFood(a, b), false, a)
  assert.ok(sameFood('3 eggs', 'egg'))
  assert.ok(sameFood('cheddar cheese', 'cheddar'))
})
test('natural input preserves units, preparation and explicit limits', () => {
  const request = parseEntry(
    'I have 3 eggs, 2 cups of cooked rice, frozen peas, half an onion and olive oil. I have 20 minutes. For 2 people. No dairy.',
  )
  assert.deepEqual(request.avoid, ['dairy'])
  assert.equal(request.minutes, 20)
  assert.equal(request.people, 2)
  assert.equal(request.items.length, 5)
  assert.deepEqual(parseItem(request.items[1]), { name: 'rice', state: 'cooked', amount: 2, unit: 'cup' })
  assert.equal(parseItem(request.items[3]).amount, 0.5)
  assert.equal(recommend(request.items, { ...opts, people: 2 }).choices[0].meal.id, 'fried')
})
test('known shortage differs from uncertainty and confirmed sufficiency', () => {
  const food = ['90 g spinach', '75 g cheddar']
  assert.equal(recommend(['4 eggs', ...food], opts).choices.length, 0)
  const [partial] = recommend(['4 eggs', ...food], { ...opts, only: false }).choices
  assert.equal(partial.meal.shoppingList[0].quantity, '2')
  assert.ok(recommend(['eggs', ...food], opts).choices[0].needs.some((n) => n.status === 'check'))
  const match = recommend(['7 eggs', ...food], opts).choices[0]
  assert.ok(match.needs.every((n) => n.status === 'have'))
  assert.equal(match.extraEgg, true)
  assert.equal(match.kcal, 252)
})
test('memory never overrides time, allergies, equipment or lack of ingredients', () => {
  for (const options of [
    { minutes: 5 },
    { avoid: ['eggs'] },
    { avoid: ['vegan'] },
    { avoid: ['dairy'] },
    { equipment: 'none' as const },
    { avoid: ['unknown intolerance'] },
  ]) {
    assert.equal(recommend(sample, { ...opts, favorite: 'fold', ...options }).choices.length, 0)
  }
  assert.equal(recommend(['unknown'], opts).choices.length, 0)
  assert.equal(recommend(sample, { ...opts, minutes: 5 }).nextTime, 12)
  assert.throws(
    () =>
      generateSmartMeal({
        household: { adultsCount: 1, kidsCount: 0, toddlersCount: 0, babiesCount: 0 },
        maxCookTime: 1,
      }),
    NoMatchingMeal,
  )
})
test('family pasta reserves a plain portion before adding spinach', () => {
  const first = recommend(['pasta', 'tomatoes', 'spinach', 'olive oil'], { ...opts, minutes: 30 }).choices[0]
  assert.equal(first.meal.id, 'penne')
  assert.match(first.meal.steps[1], /Reserve/)
  assert.equal(first.needs[0].amount, 240)
})
test('substitutes only available compatible oil in quantities and instructions', () => {
  const pantry = ['2 cups cooked rice', '2 eggs', '1 cup peas', '1 tbsp canola oil']
  const options = { ...opts, people: 2 }
  const [meal] = recommend(pantry, options).choices
  assert.ok(meal.needs.every((n) => n.status === 'have'))
  assert.match(meal.meal.description, /canola oil/)
  assert.doesNotMatch(meal.meal.steps.join(' '), /olive oil/)
  assert.equal(recommend(pantry, { ...options, avoid: ['canola oil'] }).choices.length, 0)
  assert.equal(recommend(pantry, { ...options, avoid: ['oil'] }).choices.length, 0)
  assert.equal(
    recommend(['3 cups dry chickpeas', 'cucumber', 'tomatoes', 'olive oil'], opts).choices.length,
    0,
  )
})
test('instant API respects constraints and rejects invalid input', async () => {
  const post = (minutes: number) =>
    POST(
      new NextRequest('http://localhost/api/start-plan', {
        method: 'POST',
        body: JSON.stringify({
          householdSize: 3,
          pantryItems: sample,
          dietary: ['egg'],
          instant: { minutes, equipment: 'stove', only: true, separate: true, goal: 'picky' },
        }),
      }),
    )
  assert.equal((await post(-1)).status, 400)
  const response = await post(20)
  assert.equal(response.status, 200)
  assert.deepEqual((await response.json()).choices, [])
})

test('free text allergy statements are surfaced for review', () => {
  assert.deepEqual(parseEntry("eggs, spinach, cheddar. I'm allergic to milk and eggs.").avoid, [
    'milk',
    'eggs',
  ])
})
test('a recent pass breaks ties without hiding the only valid dinner', () => {
  const pantry = [...sample, 'cooked rice', 'peas', 'olive oil']
  const options = { ...opts, goal: 'quick' }
  const first = recommend(pantry, options).choices[0].meal.id
  assert.notEqual(recommend(pantry, { ...options, recent: first }).choices[0].meal.id, first)
  assert.equal(recommend(sample, { ...opts, recent: 'fold' }).choices[0].meal.id, 'fold')
})
test('optional topping time and unsupported legacy restrictions remain hard constraints', async () => {
  const food = ['7 eggs', '90g spinach', '75g cheddar']
  assert.equal(recommend(food, { ...opts, minutes: 15 }).choices[0].extraEgg, false)
  assert.equal(recommend(food, { ...opts, minutes: 17 }).choices[0].extraEgg, true)
  const response = await POST(
    new NextRequest('http://localhost/api/start-plan', {
      method: 'POST',
      body: JSON.stringify({
        householdSize: 3,
        pantryItems: food,
        dietary: ['milk', 'eggs'],
      }),
    }),
  )
  assert.equal(response.status, 422)
})
