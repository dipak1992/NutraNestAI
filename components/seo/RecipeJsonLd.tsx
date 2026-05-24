interface RecipeJsonLdProps {
  name: string
  description: string
  prepTime?: number // minutes
  cookTime?: number // minutes
  totalTime?: number // minutes
  servings?: number
  ingredients?: string[]
  steps?: string[]
  cuisine?: string
  category?: string // "Dinner", "Lunch", etc.
  image?: string
  calories?: number
}

export function RecipeJsonLd(props: RecipeJsonLdProps) {
  // Convert minutes to ISO 8601 duration format (PT30M)
  const toISO = (mins?: number) => (mins ? `PT${mins}M` : undefined)

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: props.name,
    description: props.description,
    prepTime: toISO(props.prepTime),
    cookTime: toISO(props.cookTime),
    totalTime: toISO(props.totalTime),
    recipeYield: props.servings ? `${props.servings} servings` : undefined,
    recipeIngredient: props.ingredients,
    recipeInstructions: props.steps?.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      text: step,
    })),
    recipeCuisine: props.cuisine,
    recipeCategory: props.category,
    image: props.image,
    nutrition: props.calories
      ? {
          '@type': 'NutritionInformation',
          calories: `${props.calories} calories`,
        }
      : undefined,
    author: {
      '@type': 'Organization',
      name: 'MealEase AI',
      url: 'https://www.mealeaseai.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'MealEase AI',
      url: 'https://www.mealeaseai.com',
    },
  }

  // Remove undefined values
  const clean = JSON.parse(JSON.stringify(schema))

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(clean) }}
    />
  )
}
