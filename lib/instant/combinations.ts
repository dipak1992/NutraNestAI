import { z } from 'zod'
import { sameFood } from './ingredients'
import type { Recipe, Food } from './recommend'

// The model composes a recipe using known food IDs. Quantities, timings,
// nutrition and cooking instructions are compiled locally for every source.
const bases = [
  'chickenLeftover',
  'lentilsCooked',
  'beansCooked',
  'chickpeasCooked',
  'beans',
  'lentils',
  'tofu',
  'chickpeas',
] as const
const vegetables = [
  'carrot',
  'pepper',
  'broccoli',
  'zucchini',
  'mushroom',
  'spinach',
  'tomato',
  'cucumber',
  'avocado',
  'corn',
] as const
export const composition = z
  .object({
    base: z.enum(bases),
    vegetables: z.array(z.enum(vegetables)).min(1).max(3),
    method: z.enum(['skillet', 'salad', 'tray']),
    grain: z.enum(['rice', 'quinoa', 'none']),
  })
  .strict()
export type Composition = z.infer<typeof composition>
type FoodTable = Record<Food, readonly [string, string, number, number]>
const portions = {
  chickenLeftover: 120,
  lentilsCooked: 1,
  beansCooked: 1,
  chickpeasCooked: 1,
  beans: 1,
  lentils: 1,
  tofu: 150,
  chickpeas: 1,
  carrot: 1,
  pepper: 0.5,
  broccoli: 100,
  zucchini: 120,
  mushroom: 100,
  spinach: 40,
  tomato: 1,
  cucumber: 0.5,
  avocado: 0.5,
  corn: 0.5,
}
export function kitchen(entries: string[], foods: FoodTable) {
  const listed = (k: Food) => entries.some((x) => sameFood(x, foods[k][0]))
  return {
    bases: bases.filter(listed),
    vegetables: vegetables.filter(listed),
    grains: (['rice', 'quinoa'] as const).filter(listed),
  }
}
export function combinations(entries: string[], foods: FoodTable, proposal?: Composition) {
  const stock = kitchen(entries, foods)
  const output = new Map<string, Recipe>()
  function build({ base, vegetables: veg, method, grain }: Composition, ai = false) {
    if (
      !stock.bases.includes(base) ||
      veg.some((v) => !stock.vegetables.includes(v)) ||
      new Set(veg).size !== veg.length ||
      (grain !== 'none' && !stock.grains.includes(grain))
    )
      return
    const cold = method === 'salad',
      tray = method === 'tray'
    const leftovers = foods[base][0].startsWith('cooked ')
    if (leftovers && method !== 'skillet') return
    if (
      cold &&
      (base === 'tofu' ||
        grain !== 'none' ||
        veg.some((v) => ['mushroom', 'broccoli', 'zucchini'].includes(v)))
    )
      return
    if (!cold && veg.some((v) => ['cucumber', 'avocado'].includes(v))) return
    if (tray && (grain !== 'none' || veg.includes('spinach'))) return
    const needs: Recipe['needs'] = { [base]: portions[base] }
    for (const v of veg) needs[v] = portions[v]
    if (grain !== 'none') needs[grain] = 0.75
    const id = [method, base, ...[...veg].sort(), grain].join('-')
    if (output.has(id)) return
    const protein = foods[base][0].replace(/^canned /, '')
    const produce = veg.map((v) => foods[v][0]).join(', ')
    const title =
      protein[0].toUpperCase() +
      protein.slice(1) +
      ' & ' +
      produce +
      (cold ? ' salad' : tray ? ' tray bake' : grain === 'none' ? ' skillet' : ' ' + grain + ' bowl')
    const prep = 5 + veg.length * 2
    output.set(id, {
      id,
      title,
      needs,
      picture: -1,
      source: ai ? 'ai' : 'pantry',
      method,
      prep,
      heat: cold ? 0 : tray ? 35 : 12,
      first:
        (tray ? 'Preheat the oven to 425°F (220°C). ' : '') +
        (leftovers
          ? 'Use only properly refrigerated leftovers. Break apart large pieces. '
          : base === 'tofu'
            ? 'Drain and cube the tofu. '
            : 'Drain and rinse the ' + protein + '. ') +
        'Wash fresh produce, drain canned vegetables and finely slice the ' +
        produce +
        '.',
      side:
        'Set aside vegetables for a separate serving. ' +
        (cold ? 'Offer alongside the salad.' : 'Cook them separately alongside the main portion.'),
      finish: cold
        ? 'Toss the remaining vegetables with the ' + protein + '. Serve immediately.'
        : tray
          ? 'Arrange in a single layer on a lined sheet. Roast until tender and hot throughout, turning halfway through, about 25 minutes.'
          : 'Soften the vegetables in a covered skillet with a splash of water. Stir in the ' +
            protein +
            (grain === 'none' ? '' : ' and properly refrigerated cooked ' + grain) +
            '. Heat through to 165°F (74°C), stirring regularly.',
      tip: 'Review remaining vegetables before choosing tomorrow’s meal.',
    })
  }
  if (proposal) build(proposal, true)
  for (const base of stock.bases) {
    for (const method of ['salad', 'skillet', 'tray'] as const) {
      const veg = stock.vegetables.filter((v) =>
        method === 'salad'
          ? !['zucchini', 'broccoli', 'mushroom'].includes(v)
          : !['cucumber', 'avocado', ...(method === 'tray' ? ['spinach'] : [])].includes(v),
      )
      for (let i = 0; i < veg.length; i++) {
        const selected = veg.slice(i, i + 2)
        for (const group of selected.length > 1 ? [selected, selected.slice(0, 1)] : [selected]) {
          build({ base, vegetables: group, method, grain: 'none' })
          if (method === 'skillet')
            for (const grain of stock.grains) build({ base, vegetables: group, method, grain })
        }
      }
    }
  }
  return [...output.values()]
}
