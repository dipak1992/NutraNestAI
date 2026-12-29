import { availability } from '../ios-link'
import { absoluteUrl } from '@/lib/seo'

export const dynamic = 'force-static'

export function GET() {
  const pages = [
    ['MealEase for iPhone', '/'],
    ['Dinner ideas and kitchen guides', '/blog'],
    ['Cooking for different tastes', '/dinner-ideas/family-dinner-different-tastes'],
    ['Planning for a family of four', '/meal-plan-for-family-of-4'],
    ['Meals from pantry ingredients', '/pantry-recipe-finder'],
    ['Leftover vegetable ideas', '/dinner-ideas/leftover-vegetables'],
    ['Support', '/contact'],
    ['Privacy', '/privacy'],
    ['Terms', '/terms'],
    ['Privacy choices', '/cookie-policy'],
    ['Account deletion', '/account-deletion'],
  ]
  const lines = [
    '# MealEase AI',
    '',
    `> MealEase helps families plan one dinner with different portions, check ingredients and plan leftovers. ${availability}. The website provides examples and cooking guides. Meal planning and grocery lists are in the app.`,
    '',
    '## Guides and support',
    '',
    ...pages.map(([name, path]) => `- [${name}](${absoluteUrl(path)})`),
    '',
  ]
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
