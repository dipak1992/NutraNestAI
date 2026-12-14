import type { Dinner } from './recommend'

// Keep the batch fixed. A fractional plate reserves the balance for later.
// The topping is a whole additional ingredient, never scaled with the base.
export function portionPlan(dinner: Dinner, shares: number[], addEgg: boolean) {
  if (shares.length !== dinner.meal.servings || shares.some((x) => !Number.isFinite(x) || x <= 0 || x > 1))
    throw new Error('Invalid portion sizes')
  if (addEgg && !dinner.extraEgg) throw new Error('Extra egg unavailable')
  function serving(factor: number, topping: boolean) {
    return {
      factor,
      kcal: dinner.kcal === null ? null : dinner.kcal * factor + (topping ? 72 : 0),
      protein: dinner.protein === null ? null : dinner.protein * factor + (topping ? 6.3 : 0),
      ingredients: [
        ...dinner.needs.map(({ name, unit, amount }) => ({
          name,
          unit,
          amount: (amount * factor) / dinner.meal.servings,
        })),
        ...(topping ? [{ name: 'extra egg', unit: '', amount: 1 }] : []),
      ],
    }
  }
  return {
    plates: shares.map((f, i) => serving(f, addEgg && i === 0)),
    remaining: serving(
      shares.reduce((sum, f) => sum + 1 - f, 0),
      false,
    ),
  }
}
