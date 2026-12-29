// Browser redirects only. The website proxy retires historical services separately.
const destinations: Record<string, string> = {
  pricing: '/#plans',
  upgrade: '/#plans',
  subscribe: '/#plans',
  checkout: '/#plans',
  billing: '/#plans',
  paywall: '/#plans',
  faq: '/#faq',
  about: '/#story',
  demo: '/#how-it-works',
  features: '/#how-it-works',
  samples: '/#how-it-works',
  'meal-prep-app': '/#how-it-works',
  'ai-meal-prep-planner': '/#how-it-works',
  'weekly-meal-prep-with-grocery-list': '/blog/category/weekly',
  compare: '/blog/category/commercial',
  tools: '/#iphone',
  guides: '/blog',
  help: '/contact',
  support: '/contact',
  press: '/contact',
  changelog: '/blog',
  'content-machine': '/blog',
  'growth-dashboard': '/blog',
  'for-ai-assistants': '/',
  meals: '/#ideas',
  offline: '/',
  link: '/',
  status: '/contact',
  recipes: '/#how-it-works',
}
export function marketingDestination(path: string) {
  if (path.startsWith('/press/')) return null
  if (path.startsWith('/tools/')) {
    const tool = path.split('/')[2]
    if (tool === 'macro-target-meal-planner') return '/#household'
    if (['grocery-budget-calculator', 'dinner-cost-estimator'].includes(tool)) return '/#savings'
    if (['pantry-recipe-finder', 'tonight-dinner-generator'].includes(tool)) return '/#kitchen'
    if (tool === 'leftovers-converter') return '/leftover-recipe-ideas'
    if (tool === 'family-meal-plan-generator') return '/#week'
  }
  const root = path.split('/')[1]
  if (Object.hasOwn(destinations, root)) return destinations[root]
  if (
    /^(?:login|signup|sign-in|sign-up|register|start|tonight|scan|scanner|try|dashboard|decide|family|grocery-list|insights|leftovers|meal|onboarding|pantry|plan|planner|referral|saved|budget)$/.test(
      root,
    )
  )
    return '/#iphone'
  return null
}
