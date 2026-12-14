import { test, expect } from '@playwright/test'

test.beforeEach(async ({ context }) => {
  await context.route('**/*', route => {
    const url = new URL(route.request().url())
    if (url.origin !== 'http://127.0.0.1:3219' || url.pathname.startsWith('/api/')) {
      return route.abort()
    }
    return route.continue()
  })
})

test('landing and public meal sample navigation', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#main-content')).toBeVisible()
  await expect(page).toHaveTitle(/MealEase/)
  await page.goto('/samples')
  await page.locator('a[href^="/samples/"]').first().click()
  await expect(page).toHaveURL(/\/samples\/.+/)
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible()
})

test('login links to registration without submitting credentials', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByText('Welcome back', { exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'Sign up free' }).click()
  await expect(page).toHaveURL(/\/signup/)
  await expect(page.locator('input[type=email]').first()).toBeVisible()
})

for (const status of [200, 422, 429]) {
  test('sample scan handles status ' + status, async ({ page }) => {
    let release!: () => void
    const pending = new Promise<void>(resolve => { release = resolve })
    await page.route('**/api/scan/demo', async route => {
      await pending
      await route.fulfill({ status, json: status === 200
        ? { ingredients: [{ id: 'fixture', name: 'Chickpeas' }], recipes: [] }
        : { error: 'no food' } })
    })
    await page.goto('/demo/scan')
    await page.getByRole('button', { name: /sample photo/i }).click()
    try {
      await expect(page.getByText('Analyzing your ingredients...')).toBeVisible()
    } finally {
      release()
    }
    const expected = status === 200 ? 'Chickpeas' : status === 422 ? 'No food detected' : 'Demo limit reached'
    await expect(page.getByText(expected, { exact: true })).toBeVisible()
  })
}

for (const [tool, expected] of [
  ['pantry-recipe-finder', 'Pantry-first dinner ideas'],
  ['leftovers-converter', 'Leftovers transformation'],
  ['family-meal-plan-generator', 'Family meal plan starter'],
  ['grocery-budget-calculator', 'Target: about $15 per dinner for 3 people'],
]) {
  test('public generator ' + tool, async ({ page }) => {
    await page.goto('/tools/' + tool)
    await page.getByLabel('What should MealEase know?').fill('Rice and beans')
    await page.getByLabel('Household size').fill('3')
    await page.getByLabel(/Weekly dinner budget|Budget target/).fill('75')
    const generator = page.locator('section').filter({ has: page.getByText('Free generator', { exact: true }) })
    await generator.getByRole('button').click()
    await expect(page.getByText(expected, { exact: true })).toBeVisible()
  })
}

test('guest Tonight recovers from a failed suggestion on retry', async ({ page }) => {
  let attempts = 0
  await page.route('**/api/guest-meal', route => {
    if (++attempts === 1) return route.fulfill({ status: 503, json: {} })
    return route.fulfill({ json: {
      id: 'fixture', title: 'Fixture rice bowl', estimatedCost: 5, servings: 2, prepTime: 5,
      cookTime: 10, difficulty: 'easy', ingredients: [], tags: [], steps: [], variations: [],
    } })
  })
  await page.goto('/tonight')
  await page.getByRole('button', { name: 'Try again' }).click({ timeout: 8000 })
  await expect(page.getByRole('heading', { name: 'Fixture rice bowl' })).toBeVisible({ timeout: 10000 })
  expect(attempts).toBe(2)
})

test('pricing hydrates with reduced motion and keeps billing controls interactive', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/pricing')
  const monthly = page.getByRole('button', { name: 'Monthly', exact: true })
  const annual = page.getByRole('button', { name: /^Annual/ })
  await monthly.click()
  await expect(monthly).toHaveAttribute('aria-pressed', 'true')
  await annual.click()
  await expect(annual).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(errors).toEqual([])
})
