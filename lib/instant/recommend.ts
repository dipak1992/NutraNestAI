import { parseItem, sameFood } from './ingredients'
import type { SmartMealResult } from '@/lib/engine/types'

// Approximate kcal and protein (g) per named unit, not dietary targets.
import { catalogDinners } from './catalog'
import { combinations, type Composition } from './combinations'
export const foods = {
  chickenLeftover: ['cooked chicken breast', 'g', 1.65, 0.31],
  lentilsCooked: ['cooked lentils', 'cup', 230, 18],
  beansCooked: ['cooked black beans', 'cup', 220, 14],
  chickpeasCooked: ['cooked chickpeas', 'cup', 260, 14],
  tofu: ['tofu', 'g', 0.85, 0.09],
  beans: ['canned black beans', 'cup', 220, 14],
  lentils: ['canned lentils', 'cup', 230, 18],
  broccoli: ['broccoli', 'g', 0.34, 0.028],
  carrot: ['carrot', '', 25, 0.6],
  zucchini: ['zucchini', 'g', 0.17, 0.012],
  mushroom: ['mushroom', 'g', 0.22, 0.031],
  quinoa: ['cooked quinoa', 'cup', 222, 8],
  avocado: ['avocado', '', 240, 3],
  corn: ['canned corn', 'cup', 130, 4],
  egg: ['egg', '', 72, 6.3],
  spinach: ['fresh spinach', 'g', 0.23, 0.029],
  cheese: ['cheddar', 'g', 4.03, 0.249],
  rice: ['cooked rice', 'cup', 205, 4.3],
  peas: ['peas', 'cup', 125, 8],
  pasta: ['dry pasta', 'g', 3.71, 0.13],
  tomato: ['tomato', '', 22, 1.1],
  cucumber: ['cucumber', '', 30, 1.3],
  chickpeas: ['canned chickpeas', 'cup', 210, 11],
  canola: ['canola oil', 'tsp', 40, 0],
  oil: ['olive oil', 'tsp', 40, 0],
  chicken: ['chicken breast', 'g', 1.2, 0.225],
  pepper: ['bell pepper', '', 31, 1],
} as const
export type Food = keyof typeof foods
export type Recipe = {
  source?: 'pantry' | 'ai'
  method?: Composition['method']
  id: string
  title: string
  picture: number
  prep: number
  heat: number
  needs: Partial<Record<Food, number>>
  first: string
  finish: string
  side: string
  tip: string
}
const recipes: Recipe[] = [
  {
    id: 'fold',
    title: 'Spinach & cheddar omelette',
    picture: 0,
    prep: 4,
    heat: 8,
    needs: { egg: 2, spinach: 30, cheese: 25 },
    first:
      'Rinse the spinach and wilt it in a nonstick skillet. Transfer to a plate. Beat the eggs and grate the cheddar.',
    side: 'Keep the wilted spinach on the side for anyone who prefers a plain cheese omelette.',
    finish:
      'Pour the eggs into the warm skillet over medium-low heat. Add the remaining spinach and cheddar, fold and cook until set throughout, 160°F (71°C).',
    tip: 'Use extra spinach in a tomato pasta tomorrow.',
  },
  {
    id: 'fried',
    title: 'Golden egg rice with peas',
    picture: 1,
    prep: 4,
    heat: 10,
    needs: { rice: 1, egg: 1, peas: 0.5, oil: 1 },
    first:
      'Cook the peas according to the package. Beat the eggs and scramble in olive oil in a wide skillet until firm.',
    side: 'Set the peas aside and offer them separately with the rice.',
    finish:
      'Add properly refrigerated cooked rice and any remaining peas. Break up clumps and stir until the whole dish reaches 165°F (74°C).',
    tip: 'Save unused peas for a quick soup.',
  },
  {
    id: 'penne',
    title: 'Fresh tomato & spinach pasta',
    picture: 2,
    prep: 5,
    heat: 18,
    needs: { pasta: 80, tomato: 1, spinach: 30, oil: 1 },
    first:
      'Boil the pasta in water according to the package. Meanwhile, wash the vegetables. Dice the tomatoes and soften in olive oil. Drain the pasta and toss with the tomatoes.',
    side: 'Reserve a portion of tomato pasta before stirring in the spinach.',
    finish: 'Stir the spinach through the remaining hot pasta until wilted. Divide among plates.',
    tip: 'Use extra tomatoes in a chickpea salad.',
  },
  {
    id: 'salad',
    title: 'Crunchy chickpea & cucumber salad',
    picture: 3,
    prep: 10,
    heat: 0,
    needs: { chickpeas: 1, cucumber: 0.5, tomato: 1, oil: 1 },
    first:
      'Drain and rinse the canned chickpeas. Wash the cucumber and tomatoes and dice them into small pieces.',
    side: 'Put the chopped vegetables and chickpeas in separate piles for a plate with distinct textures.',
    finish: 'Toss the remaining vegetables and chickpeas with the olive oil. Divide into bowls.',
    tip: 'Mash extra chickpeas with olive oil for a spread.',
  },
  {
    id: 'bowl',
    title: 'Chicken & sweet pepper rice bowls',
    picture: 4,
    prep: 6,
    heat: 16,
    needs: { chicken: 120, pepper: 0.5, rice: 1, oil: 1 },
    first:
      'Wash and dice the pepper. Sauté in olive oil until soft and transfer to a clean plate. On a separate board, slice the raw chicken thinly. Wash hands and utensils.',
    side: 'Keep the peppers in a separate serving bowl so each person can choose their own.',
    finish:
      'Cook chicken in the skillet to 165°F (74°C). Reheat properly refrigerated cooked rice separately to 165°F (74°C). Serve chicken over rice with peppers.',
    tip: 'Use extra bell pepper in scrambled eggs.',
  },
]
export type Options = {
  people: number
  minutes: number
  only: boolean
  avoid: string[]
  separate: boolean
  equipment: 'stove' | 'none' | 'oven'
  cuisine?: string
  ai?: boolean
  recent?: string
  favorite?: string
  priority?: string[]
  goal?: string
}
export type Need = {
  name: string
  unit: string
  amount: number
  status: 'have' | 'check' | 'missing'
  short: number
}
export type Dinner = {
  meal: SmartMealResult
  needs: Need[]
  source: 'pantry' | 'ai' | 'library' | 'curated'
  kcal: number | null
  protein: number | null
  picture: number
  favorite: boolean
  extraEgg: boolean
  toppingMinutes: number
  tip: string
}
const grams: Record<string, number> = { g: 1, kg: 1000, oz: 28.35, lb: 453.59 }
function available(entries: string[], food: Food, required: number): Need {
  return measure(entries, foods[food][0], foods[food][1], required)
}
function measure(entries: string[], name: string, unit: string, required: number): Need {
  let total = 0,
    uncertain = false
  for (const raw of entries) {
    const item = parseItem(raw)
    if (!sameFood(raw, name) || item.amount === 0 || !Number.isFinite(item.amount ?? 0)) continue
    if (name === 'canned chickpeas' && /\b(?:raw|dry|dried|uncooked)\b/i.test(raw)) continue
    if (name.startsWith('canned ') && ['raw', 'dry'].includes(item.state)) continue
    if (item.state === 'frozen' && name !== 'peas') continue
    if (item.amount === null || (name === 'canned chickpeas' && !raw.toLowerCase().includes('canned'))) {
      uncertain = true
      continue
    }
    if (item.unit === unit) total += item.amount
    else if (Object.hasOwn(grams, unit) && Object.hasOwn(grams, item.unit))
      total += (item.amount * grams[item.unit]) / grams[unit]
    else if (unit === 'tsp' && item.unit === 'tbsp') total += item.amount * 3
    else if (unit === 'tbsp' && item.unit === 'tsp') total += item.amount / 3
    else uncertain = true
  }
  const short = Math.ceil(Math.max(0, required - total - 1e-9) * 100) / 100
  return {
    name,
    unit,
    amount: required,
    short,
    status: short === 0 ? 'have' : uncertain ? 'check' : 'missing',
  }
}

const excluded = new Map<string, Food[]>([
  ['oil', ['oil', 'canola']],
  ['black beans', ['beans', 'beansCooked']],
  ['lentils', ['lentils', 'lentilsCooked']],
  ['vegetarian', ['chicken']],
  ['pescatarian', ['chicken']],
  ['vegan', ['chicken', 'egg', 'cheese', 'pasta']],
  ['milk', ['cheese']],
  ['dairy', ['cheese']],
  ['cheese', ['cheese']],
  ['egg', ['egg', 'pasta']],
  ['gluten', ['pasta']],
  ['wheat', ['pasta']],
  ['omnivore', []],
  ['soy', ['tofu']],
  ['peanut', []],
  ['nut', []],
  ['tree nut', []],
  ['sesame', []],
  ['fish', []],
  ['shellfish', []],
  ['pork', []],
  ['beef', []],
  ['chicken', ['chicken']],
  ['meat', ['chicken']],
  ['legumes', ['peas', 'chickpeas', 'beans', 'lentils', 'tofu']],
  ['tomatoes', ['tomato']],
])
export function recommend(entries: string[], options: Options, proposal?: Composition) {
  entries = Array.from(new Set(entries.map((x) => x.trim().toLowerCase())))
  const { people, minutes, avoid, separate, only } = options
  const banned = new Set<Food>()
  const unresolved: string[] = []
  for (const raw of avoid) {
    const key = parseItem(
      raw
        .toLowerCase()
        .replace(/[_-]/g, ' ')
        .replace(/^avoid | free$/g, '')
        .replace(/nuts$/, 'nut')
        .replace(/peanuts$/, 'peanut'),
    ).name
    const matches =
      excluded.get(key) ??
      (Object.keys(foods) as Food[]).filter((f) => key === parseItem(foods[f][0]).name || f === key)
    if (!matches.length && !excluded.has(key)) unresolved.push(raw)
    for (const f of matches) banned.add(f)
  }
  if (banned.has('chicken')) banned.add('chickenLeftover')
  if (banned.has('lentils')) banned.add('lentilsCooked')
  if (banned.has('beans')) banned.add('beansCooked')
  if (banned.has('chickpeas')) banned.add('chickpeasCooked')
  const choices: Dinner[] = []
  let nextTime: number | undefined
  let nextShopping: string[] | undefined
  if (!unresolved.length)
    for (const base of [...recipes, ...combinations(entries, foods, proposal)]) {
      if (base.method === 'tray' && options.equipment !== 'oven') continue
      let recipe = base
      const oil = base.needs.oil
      if (
        oil &&
        (banned.has('oil') || available(entries, 'oil', oil * people).status === 'missing') &&
        !banned.has('canola') &&
        available(entries, 'canola', oil * people).status !== 'missing'
      ) {
        const needs = { ...base.needs, canola: oil }
        delete needs.oil
        const swap = (line: string) => line.replaceAll('olive oil', 'canola oil')
        recipe = {
          ...base,
          id: base.id + '-canola',
          needs,
          first: swap(base.first),
          finish: swap(base.finish),
          tip: swap(base.tip),
        }
      }
      const keys = Object.keys(recipe.needs) as Food[]
      if (keys.some((f) => banned.has(f)) || (recipe.heat > 0 && options.equipment === 'none')) continue
      const needs = keys.map((f) => available(entries, f, recipe.needs[f]! * people))
      const missing = needs.filter((n) => n.status === 'missing')
      const present = needs.filter((n) => n.status !== 'missing')
      if (!present.some((n) => !n.name.endsWith(' oil'))) continue
      const time =
        recipe.prep + recipe.heat * Math.ceil(people / 3) + (recipe.source ? Math.max(0, people - 3) * 2 : 0)
      if (minutes && time > minutes) {
        if (!only || !missing.length) nextTime = Math.min(nextTime ?? Infinity, time)
        continue
      }
      if (only && missing.length) {
        if (!nextShopping || missing.length < nextShopping.length) nextShopping = missing.map((n) => n.name)
        continue
      }
      const nutrient = (index: 2 | 3) => keys.reduce((sum, f) => sum + foods[f][index] * recipe.needs[f]!, 0)
      const kcal = Math.round(nutrient(2)),
        protein = Math.round(nutrient(3) * 10) / 10
      const favorite = options.favorite === recipe.id
      const urgent = present.filter((n) => options.priority?.some((v) => sameFood(v, n.name))).length
      const checks = needs.filter((n) => n.status === 'check').length
      const cuisine =
        (
          {
            fold: 'american',
            fried: 'asian',
            penne: 'italian',
            salad: 'mediterranean',
            bowl: 'global',
          } as Record<string, string>
        )[base.id] ?? 'global'
      const score =
        -missing.length * 10000 -
        (checks ? 1000 : 0) +
        (favorite ? 400 : 0) +
        (options.cuisine === cuisine ? 80 : 0) +
        (recipe.source === 'ai' ? 45 : 0) +
        (recipe.source ? 0 : 8) +
        urgent * (options.goal === 'leftovers' ? 60 : 35) +
        (options.goal === 'protein' ? protein * 2 : 0) +
        (options.goal === 'picky' && recipe.id === 'fold' ? 30 : 0) +
        (options.goal === 'budget' && !keys.includes('chicken') ? 20 : 0) +
        present.length * 5 -
        (options.recent === recipe.id ? 15 : 0) -
        time
      const availability = missing.length
        ? 'You need ' + missing.map((n) => n.name).join(', ') + '.'
        : checks
          ? 'You listed all the ingredients. Check the quantities before cooking.'
          : 'Your list covers all required quantities.'
      const reason = recipe.needs.canola
        ? availability + ' Use your canola oil in place of olive oil.'
        : availability
      const steps = [recipe.first, ...(separate ? [recipe.side] : []), recipe.finish]
      if (people > 3 && recipe.heat)
        steps.unshift('Divide into batches of up to three portions. Repeat the cooking steps for each batch.')
      const meal: SmartMealResult = {
        id: recipe.id,
        title: recipe.title,
        description: reason,
        tagline: recipe.side,
        cuisineType: cuisine,
        prepTime: time - recipe.heat * Math.ceil(people / 3),
        cookTime: recipe.heat * Math.ceil(people / 3),
        totalTime: time,
        estimatedCost: 0,
        servings: people,
        difficulty: 'easy',
        tags: ['Instant Meal'],
        steps,
        variations: [],
        leftoverTip: recipe.tip,
        ingredients: needs.map((n) => ({
          name: n.name,
          quantity: String(n.amount),
          unit: n.unit,
          fromPantry: n.status !== 'missing',
          category: 'other',
        })),
        shoppingList: missing.map((n) => ({
          name: n.name,
          quantity: String(n.short),
          unit: n.unit,
          estimatedCost: 0,
          category: 'other',
          substituteOptions: [],
        })),
        meta: {
          score,
          matchedPantryItems: present.map((n) => n.name),
          pantryUtilization: present.length / needs.length,
          simplifiedForEnergy: false,
          pickyEaterAdjusted: separate,
          localityApplied: false,
          selectionReason: reason,
        },
      }
      choices.push({
        meal,
        needs,
        kcal,
        protein,
        picture: recipe.picture,
        source: recipe.source ?? 'curated',
        favorite,
        tip: recipe.tip,
        toppingMinutes: 5,
        extraEgg:
          (!minutes || time + 5 <= minutes) &&
          options.equipment !== 'none' &&
          !banned.has('egg') &&
          available(entries, 'egg', (recipe.needs.egg ?? 0) * people + 1).status === 'have',
      })
    }
  if (!unresolved.length)
    choices.push(
      ...catalogDinners(entries, options, (name, unit, amount) => measure(entries, name, unit, amount)),
    )
  const ranked = choices.sort((a, b) => b.meal.meta.score - a.meal.meta.score)
  const distinct = new Set<string>()
  const selected = ranked
    .filter((d) => {
      const family =
        d.source === 'pantry' || d.source === 'ai' ? d.meal.id.split('-').slice(0, 2).join('-') : d.meal.id
      if (distinct.has(family)) return false
      distinct.add(family)
      return true
    })
    .slice(0, 3)
  return {
    choices: selected,
    nextTime,
    nextShopping,
    unresolved,
  }
}
