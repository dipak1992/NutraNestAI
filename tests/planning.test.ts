import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeIngredientKey } from '@/lib/budget/categorize'
import { buildGroceryList, mergeGroceryListsPreservingEdits } from '@/lib/planner/grocery'
import { matchPantryMeals } from '@/lib/engine/decide'
import { smartMealRequestSchema } from '@/lib/validation/input'

test('ingredient keys unify case and internal spacing', () => {
  assert.equal(normalizeIngredientKey('Brown   Rice'), 'brown_rice')
})

test('meal requests require household members and respect time bounds', () => {
  assert.equal(smartMealRequestSchema.safeParse({ household: {} }).success, false)
  const household = { adultsCount: 1 }
  assert.equal(smartMealRequestSchema.safeParse({ household, maxCookTime: 4 }).success, false)
  assert.equal(smartMealRequestSchema.safeParse({ household, maxCookTime: 5 }).success, true)
})

test('grocery regeneration merges units and preserves pantry and checked edits', () => {
  const [meal] = matchPantryMeals(['rice'], {
    household: { adultsCount: 1, kidsCount: 0, toddlersCount: 0, babiesCount: 0 },
  })
  const item = { name: 'Rice', quantity: '1', category: 'grain', estimatedCost: 2, substituteOptions: [] }
  const meals = ['cup', 'cups'].map(unit => ({ ...meal, title: unit, shoppingList: [{ ...item, unit }] }))
  const list = buildGroceryList(meals, [], 'standard', '2026-01-05')
  assert.equal(list.items.length, 1)
  assert.equal(list.items[0].quantity, 2)
  assert.equal(list.totalEstimatedCost, 4)
  const previous = buildGroceryList(meals, ['rice'], 'standard', list.weekStart)
  previous.items[0].isChecked = true
  const merged = mergeGroceryListsPreservingEdits(previous, list)
  assert.equal(merged.items[0].isChecked, true)
  assert.equal(merged.totalEstimatedCost, 0)
  assert.equal(list.totalEstimatedCost, 4)
})
