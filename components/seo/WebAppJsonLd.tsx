export function WebAppJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'MealEase AI',
    description:
      'AI-powered household food operating system. Get dinner suggestions, scan your fridge, plan meals, and generate grocery lists automatically.',
    url: 'https://www.mealeaseai.com',
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description: 'Free tier with basic features',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '150',
      bestRating: '5',
    },
    featureList: [
      'AI Tonight Dinner Suggestions',
      'Fridge Photo Scanning (Snap & Cook)',
      'Weekly Meal Autopilot',
      'Smart Grocery Lists',
      'Leftovers AI Transformation',
      'Budget Intelligence',
      'Household Memory',
    ],
  }

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
