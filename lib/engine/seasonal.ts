/**
 * Seasonal ingredient intelligence
 * Maps months to in-season produce for cost and freshness optimization
 */

type Season = 'spring' | 'summer' | 'fall' | 'winter'

const SEASONAL_PRODUCE: Record<Season, string[]> = {
  spring: [
    'asparagus', 'artichoke', 'peas', 'radish', 'spinach', 'strawberry',
    'rhubarb', 'arugula', 'leek', 'green onion', 'mint', 'chive',
  ],
  summer: [
    'tomato', 'corn', 'zucchini', 'bell pepper', 'cucumber', 'eggplant',
    'peach', 'watermelon', 'blueberry', 'basil', 'green bean', 'okra',
    'cherry', 'plum', 'nectarine', 'melon', 'berry',
  ],
  fall: [
    'pumpkin', 'squash', 'sweet potato', 'apple', 'pear', 'cranberry',
    'brussels sprout', 'cauliflower', 'broccoli', 'kale', 'turnip',
    'fig', 'grape', 'pomegranate', 'persimmon',
  ],
  winter: [
    'citrus', 'orange', 'grapefruit', 'lemon', 'cabbage', 'parsnip',
    'rutabaga', 'beet', 'carrot', 'celery root', 'leek', 'potato',
    'onion', 'garlic', 'winter squash', 'kale',
  ],
}

function getCurrentSeason(): Season {
  const month = new Date().getMonth() // 0-11
  if (month >= 2 && month <= 4) return 'spring'
  if (month >= 5 && month <= 7) return 'summer'
  if (month >= 8 && month <= 10) return 'fall'
  return 'winter'
}

/**
 * Get currently in-season ingredients
 */
export function getSeasonalIngredients(): string[] {
  return SEASONAL_PRODUCE[getCurrentSeason()]
}

/**
 * Calculate a seasonal score for a meal (0-1)
 * Higher = more seasonal ingredients used
 */
export function getSeasonalScore(ingredientNames: string[]): number {
  if (ingredientNames.length === 0) return 0.5 // neutral

  const seasonal = getSeasonalIngredients()
  const matches = ingredientNames.filter(name =>
    seasonal.some(s => name.toLowerCase().includes(s))
  )

  return matches.length / ingredientNames.length
}

/**
 * Get seasonal bonus for scoring (0 to +15 points)
 */
export function getSeasonalBonus(ingredientNames: string[]): number {
  const score = getSeasonalScore(ingredientNames)
  return Math.round(score * 15) // Max +15 bonus points
}

/**
 * Get current season label for UI
 */
export function getSeasonLabel(): string {
  const season = getCurrentSeason()
  return season.charAt(0).toUpperCase() + season.slice(1)
}
