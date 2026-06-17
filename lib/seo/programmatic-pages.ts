// ============================================================
// Programmatic SEO Landing Pages — Long-Tail GEO Targeting
// Generates statically-built pages for specific search queries
// ============================================================

export interface SEOPage {
  slug: string
  title: string
  description: string
  h1: string
  subtitle: string
  keywords: string[]
  features: string[] // which MealEase features to highlight
  cta: string
}

export const SEO_PAGES: SEOPage[] = [
  {
    slug: 'ai-meal-planner-for-families',
    title: 'AI Meal Planner for Families | MealEase',
    description:
      'The AI meal planner built for busy families. Get personalized dinner suggestions, scan your fridge, and generate grocery lists automatically. Free to start.',
    h1: 'The AI Meal Planner Built for Busy Families',
    subtitle:
      "Stop arguing about dinner. MealEase learns your family's preferences, checks what's in your fridge, and suggests meals everyone will love.",
    keywords: [
      'ai meal planner',
      'family meal planning',
      'dinner planner for families',
      'weekly meal plan generator',
    ],
    features: ['tonight', 'autopilot', 'household'],
    cta: "Plan Your Family's Meals Free",
  },
  {
    slug: 'budget-meal-planning-app',
    title: 'Budget Meal Planning App | Save $200/month | MealEase',
    description:
      'AI-powered budget meal planning that actually saves money. Track grocery spending, reduce food waste, and eat well on any budget.',
    h1: 'Meal Planning That Saves You $200/Month',
    subtitle:
      "MealEase tracks your budget, uses what's already in your fridge, and suggests meals that maximize every dollar.",
    keywords: [
      'budget meal planning',
      'cheap meal planner',
      'save money on groceries',
      'budget dinner ideas',
    ],
    features: ['budget', 'leftovers', 'grocery'],
    cta: 'Start Saving on Groceries',
  },
  {
    slug: 'ai-dinner-suggestions-tonight',
    title: 'What Should I Make for Dinner Tonight? | AI Suggestions | MealEase',
    description:
      "Get instant AI dinner suggestions based on what's in your fridge. No more decision fatigue — just open the app and cook.",
    h1: 'What Should You Make for Dinner Tonight?',
    subtitle:
      "It's 5pm. You're tired. MealEase checks your fridge and tells you exactly what to cook — in 3 seconds.",
    keywords: [
      'what to make for dinner',
      'dinner suggestions tonight',
      'ai dinner ideas',
      'quick dinner ideas',
    ],
    features: ['tonight', 'scan', 'quick'],
    cta: "Get Tonight's Suggestion",
  },
  {
    slug: 'fridge-scanner-meal-app',
    title: 'Fridge Scanner App — Snap a Photo, Get Recipes | MealEase',
    description:
      'Take a photo of your fridge and get instant recipe suggestions. MealEase uses AI to identify your ingredients and suggest meals you can actually make.',
    h1: 'Snap Your Fridge. Get Dinner Ideas.',
    subtitle:
      "MealEase uses AI vision to identify what's in your fridge and instantly suggests recipes using those exact ingredients.",
    keywords: [
      'fridge scanner app',
      'photo to recipe',
      'snap and cook',
      'ingredient scanner',
    ],
    features: ['scan', 'tonight', 'leftovers'],
    cta: 'Try the Fridge Scanner Free',
  },
  {
    slug: 'leftover-recipe-generator',
    title: 'Leftover Recipe Generator — Turn Scraps into Meals | MealEase',
    description:
      "Don't throw away leftovers. MealEase uses AI to transform your remaining ingredients into delicious new meals. Reduce waste, save money.",
    h1: "Turn Leftovers into Tomorrow's Best Meal",
    subtitle:
      'Half a chicken, some rice, and wilting vegetables? MealEase transforms them into a chef-quality dinner in seconds.',
    keywords: [
      'leftover recipe generator',
      'what to make with leftovers',
      'reduce food waste',
      'leftover meal ideas',
    ],
    features: ['leftovers', 'scan', 'budget'],
    cta: 'Transform Your Leftovers',
  },
  {
    slug: 'weekly-meal-prep-planner-with-grocery-list',
    title: 'Weekly Meal Prep Planner with Grocery List | MealEase',
    description:
      'AI generates your entire week of meals plus a complete grocery list. One tap to plan, one tap to shop. Free to start.',
    h1: 'Your Entire Week Planned in 30 Seconds',
    subtitle:
      "Tell MealEase your preferences once. Get a full week of meals, prep instructions, and a ready-to-shop grocery list — every Sunday.",
    keywords: [
      'weekly meal prep planner',
      'meal plan with grocery list',
      'weekly meal planning app',
      'automated meal planner',
    ],
    features: ['autopilot', 'grocery', 'budget'],
    cta: 'Generate Your Weekly Plan',
  },
]

export function getPageBySlug(slug: string): SEOPage | undefined {
  return SEO_PAGES.find((p) => p.slug === slug)
}
