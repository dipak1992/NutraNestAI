// Public browser routes only. Do not intercept invitations, shared links or auth callbacks.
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
  link: '/', status: '/contact', recipes: '/#how-it-works',
}
export function marketingDestination(path: string) {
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
