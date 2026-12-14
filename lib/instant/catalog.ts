import { MEAL_DATABASE } from '@/lib/engine/meals'
import { fitsRequest } from '@/lib/engine/engine'
import { parseItem, sameFood } from './ingredients'
import type { Dinner, Need, Options } from './recommend'

const library = MEAL_DATABASE.map((meal) => ({
  meal,
  names: new Set(meal.ingredients.map((i) => parseItem(i.name).name)),
  method: meal.steps.join(' ').toLowerCase(),
}))

// Only use recipes whose yield, units and method can be represented without guessing.
export function catalogDinners(
  entries: string[],
  options: Options,
  measure: (name: string, unit: string, amount: number) => Need,
) {
  const candidates: Dinner[] = []
  const { people, minutes, only, avoid, equipment, cuisine } = options
  const names = new Set(entries.map((x) => parseItem(x).name))
  for (const { meal: m, names: foods, method } of library) {
    if (!m.servings || !m.steps.length || !m.ingredients.length || foods.size !== m.ingredients.length)
      continue
    const coverage = [...foods].filter((n) => names.has(n))
    if (coverage.length < 2 || coverage.length / foods.size < 0.4) continue
    if (
      /overnight|ferment|marinate for|hours|days|blender|pressure cooker|instant pot|slow cooker|air fryer|microwave|food processor|grill\b|broiler/.test(
        method,
      )
    )
      continue
    if (/oven|\bbake\b|\broast\b/.test(method) && equipment !== 'oven') continue
    if (equipment === 'none' && (m.cookTime > 0 || /boil|heat|cook|fry|simmer/.test(method))) continue
    const batches = Math.ceil(people / m.servings)
    const prep = m.prepTime * batches,
      cook = m.cookTime * batches,
      time = prep + cook
    if (time <= 0 || (minutes && time > minutes)) continue
    const filters = avoid.map((x) => x.trim().toLowerCase().replace(/[ _]/g, '-'))
    const diets = filters.filter((x) => ['vegetarian', 'vegan', 'pescatarian'].includes(x))
    const allergens = filters.filter((x) => !diets.includes(x))
    if (
      diets.some((d) => !m.dietaryCompat.includes(d)) ||
      allergens.some((a) => !m.dietaryCompat.includes(a.endsWith('-free') ? a : a + '-free'))
    )
      continue
    if (
      !fitsRequest(m, {
        household: { adultsCount: people, kidsCount: 0, toddlersCount: 0, babiesCount: 0 },
        allergies: allergens,
        dietaryRestrictions: filters,
      })
    )
      continue
    const needs: Need[] = []
    const required = m.ingredients.filter(
      (i) => !(/^(salt|black pepper|pepper)$/i.test(i.name) && /^to taste$/i.test(i.unit)),
    )
    for (const item of required) {
      const qty = parseItem(item.quantity + ' amount')
      // Some imports put a preparation note after a count or unit.
      // Keep non-numeric measures visible instead of assuming a weight.
      const unit = item.unit
        .toLowerCase()
        .trim()
        .replace(/^(tbs|tbls|tblsp)\b/, 'tbsp')
        .replace(
          /(?:^| )(?:(?:peeled |finely )?(?:chopped|diced|sliced|crushed|minced|beaten)(?: thinly)?)$/,
          '',
        )
        .replace(/^clove$/, 'cloves')
        .trim()
      if (
        !qty.amount ||
        !/^((?:\d+ )?\d+(?:[./]\d+)?|[½¼¾])$/.test(item.quantity.trim()) ||
        !/^(?:g|kg|oz|ounces?|lbs?|cups?|pinch|handful|bunch|dash|sprigs?|slices?|leaves|whole|l|small bunch|packet|inch piece|tablespoons?|tbsp|teaspoons?|tsp|ml|cloves?|pieces?|large|medium|small|cans?|stalks?|pieces \([\d.]+ oz each\)|cans? \([\d.]+ oz(?: each)?\)|)$/.test(
          unit,
        )
      )
        break
      const normalized = parseItem('1 ' + unit + ' placeholder')
      const amount = (qty.amount * people) / m.servings
      if (Math.abs(amount * 1000 - Math.round(amount * 1000)) > 0.00001) break
      needs.push(
        measure(
          item.name,
          normalized.name === 'placeholder' ? normalized.unit : unit,
          Math.round(amount * 1000) / 1000,
        ),
      )
    }
    if (needs.length !== required.length) continue
    const missing = needs.filter((i) => i.status === 'missing')
    const present = needs.filter((i) => i.status !== 'missing')
    if (
      missing.length > (only ? 0 : 3) ||
      present.length < 2 ||
      !present.some((n) => m.keyIngredients.some((k) => sameFood(k, n.name)))
    )
      continue
    const checks = needs.some((n) => n.status === 'check')
    const favorite = options.favorite === m.id
    const urgent = present.filter((i) => options.priority?.some((x) => sameFood(x, i.name))).length
    const score =
      -10000 * missing.length -
      (checks ? 1000 : 0) +
      (favorite ? 400 : 0) +
      (cuisine && m.cuisineTags.some((c) => c === cuisine) ? 80 : 0) +
      urgent * 35 +
      (options.goal === 'budget' && m.costLevel === 'low' ? 20 : 0) +
      (options.goal === 'picky' ? m.kidFriendlyScore * 3 : 0) +
      present.length * 5 -
      time -
      (options.recent === m.id ? 15 : 0)
    const reason = missing.length
      ? 'You still need ' + missing.map((n) => n.name).join(', ') + '.'
      : checks
        ? 'Check amounts against the scaled recipe.'
        : 'Your list covers all required quantities.'
    const steps = [...m.steps]
    if (people !== m.servings)
      steps.unshift(
        'Use the ingredient list scaled for your table. Divide ingredients evenly across any batches.',
      )
    if (required.length !== m.ingredients.length)
      steps.unshift('Seasoning to taste is optional. Skip any unlisted seasoning.')
    if (batches > 1)
      steps.unshift('Divide ingredients into ' + batches + ' batches and repeat the recipe for each.')
    candidates.push({
      source: 'library',
      picture: -1,
      kcal: null,
      protein: null,
      extraEgg: false,
      toppingMinutes: 0,
      favorite,
      needs,
      tip: m.leftoverTip || 'Check remaining ingredients before planning tomorrow.',
      meal: {
        id: m.id,
        title: m.title,
        tagline:
          'Keep one portion separate before combining components where possible. Cook every portion fully.',
        description: reason,
        cuisineType: m.cuisineTags[0] ?? 'global',
        prepTime: prep,
        cookTime: cook,
        totalTime: time,
        servings: people,
        difficulty: m.difficulty,
        estimatedCost: (m.estimatedCost * people) / m.servings,
        tags: m.tags,
        steps,
        variations: [],
        leftoverTip: m.leftoverTip,
        ingredients: needs.map((n, i) => ({
          ...required[i],
          quantity: String(n.amount),
          unit: n.unit,
          fromPantry: n.status !== 'missing',
        })),
        shoppingList: missing.map((n) => ({
          name: n.name,
          unit: n.unit,
          quantity: String(n.short),
          category: 'other',
          estimatedCost: 0,
          substituteOptions: [],
        })),
        meta: {
          score,
          matchedPantryItems: present.map((n) => n.name),
          pantryUtilization: present.length / needs.length,
          simplifiedForEnergy: false,
          pickyEaterAdjusted: false,
          localityApplied: false,
          selectionReason: reason,
        },
      },
    })
  }
  return candidates
}
