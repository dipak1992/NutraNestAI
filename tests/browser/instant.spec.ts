import { test, expect } from '@playwright/test'

import { recommend } from '../../lib/instant/recommend'

// Keep external services offline. Production middleware requires Redis.
// The domain suite separately exercises the Next route and its schema.
test.beforeEach(async ({ context }) => {
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.origin === 'http://127.0.0.1:3219' && url.pathname === '/api/start-plan') {
      const { pantryItems, householdSize, dietary, instant } = route.request().postDataJSON()
      return route.fulfill({
        json: recommend(pantryItems, { ...instant, people: householdSize, avoid: dietary }),
      })
    }
    if (url.origin !== 'http://127.0.0.1:3219' || url.pathname.startsWith('/api/')) return route.abort()
    return route.continue()
  })
})

test('sample to three plates, cooking feedback and remembered version', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Try with sample ingredients/ }).click()
  await page.getByRole('button', { name: 'Preferences' }).click()
  await page.getByRole('combobox', { name: 'Preference', exact: true }).selectOption('picky')
  await page.getByRole('button', { name: 'Find my dinner' }).click()
  await expect(page.getByRole('heading', { name: /Spinach & cheddar omelette/ })).toBeVisible()
  await expect(page.getByText('Check available quantity')).toBeVisible()
  await expect(page.getByText(/Keep the wilted spinach/)).toBeVisible()
  await page.getByLabel('Portion for plate 2').selectOption('0.75')
  await expect(page.getByText(/189 kcal/)).toBeVisible()
  await page.getByRole('button', { name: 'Cook this' }).click()
  for (let i = 0; i < 3; i++) await page.getByRole('button', { name: 'Next step' }).click()
  await page.getByRole('button', { name: 'Finished cooking' }).click()
  await page.getByRole('button', { name: 'Remember this version' }).click()
  await page.reload()
  await expect(page.getByText(/Last favorite/)).toBeVisible()
  await page.getByRole('button', { name: 'Review these ingredients' }).click()
  await expect(page.getByRole('button', { name: 'Remove fresh spinach' })).toBeVisible()
  await page.getByRole('button', { name: 'Forget' }).click()
  await expect(page.getByText(/Last favorite/)).toHaveCount(0)
})

test('camera failure keeps the typed list and permits a manual dinner', async ({ page }) => {
  await page.route('**/api/scan/demo', (route) => route.fulfill({ status: 429, json: {} }))
  await page.goto('/start')
  const field = page.getByLabel('What’s in your kitchen?')
  await field.fill(
    'I have 3 eggs, 2 cups of cooked rice, frozen peas, half an onion and olive oil. I have 20 minutes. For 2 people.',
  )
  await page.getByRole('button', { name: 'Scan ingredients' }).click()
  await page
    .locator('input[aria-label="Upload ingredients"]')
    .setInputFiles({ name: 'fixture.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('fixture') })
  await expect(page.getByRole('status')).toContainText('Limit reached')
  await page.getByRole('button', { name: 'Review ingredients' }).click()
  await expect(page.getByLabel('People', { exact: true })).toHaveValue('2')
  await page.getByRole('button', { name: 'Remove half an onion' }).click()
  await page.getByRole('button', { name: 'Find my dinner' }).click()
  await expect(page.getByRole('heading', { name: 'Golden egg rice with peas' })).toBeVisible()
})

test('photo corrections and explicit time relaxation', async ({ page }) => {
  await page.route('**/api/scan/demo', (route) =>
    route.fulfill({
      json: {
        ingredients: ['pasta', 'tomatoes', 'olive oil', 'spinach', 'eggplant'].map((name) => ({ name })),
      },
    }),
  )
  await page.goto('/start')
  await page.getByRole('button', { name: 'Scan ingredients' }).click()
  await page
    .locator('input[aria-label="Upload ingredients"]')
    .setInputFiles({ name: 'fixture.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('fixture') })
  await page.getByRole('button', { name: 'Remove eggplant' }).click()
  await page.getByRole('button', { name: 'pasta', exact: true }).click()
  await page.getByLabel('Edit ingredient').fill('240 g pasta')
  await page.getByLabel('Edit ingredient').press('Enter')
  await page.getByRole('button', { name: 'Find my dinner' }).click()
  await page.getByRole('button', { name: 'Allow 23 minutes' }).click()
  await expect(page.getByRole('heading', { name: 'Fresh tomato & spinach pasta' })).toBeVisible()
})

test('a shortage requires consent and only the deficit reaches the signup handoff', async ({ page }) => {
  await page.goto('/start')
  await page.getByLabel('What’s in your kitchen?').fill('4 eggs, 90g spinach, 75g cheddar')
  await page.getByRole('button', { name: 'Review ingredients' }).click()
  await page.getByRole('button', { name: 'Find my dinner' }).click()
  await expect(page.getByText('No matching dinner yet')).toBeVisible()
  await page.getByRole('button', { name: 'Show a meal needing egg', exact: true }).click()
  await expect(page.getByText('Shopping needed')).toBeVisible()
  await page.getByRole('button', { name: /Sign up to save/ }).click()
  await page.waitForURL('**/signup?next=/start/save')
  const payload = await page.evaluate(() => JSON.parse(localStorage.getItem('mealease:first-plan')!))
  expect(payload.plan.days.filter((day: { meal: unknown }) => day.meal)).toHaveLength(1)
  expect(payload.groceryList.items).toHaveLength(1)
  expect(payload.groceryList.items[0].name).toBe('egg')
  expect(Number(payload.groceryList.items[0].quantity)).toBe(2)
})

test('guest pantry mode filters the sample and keeps corrections', async ({ page }) => {
  await page.goto('/tonight?mode=pantry')
  await page.getByRole('button', { name: /Try with sample/ }).click()
  await page.getByRole('button', { name: 'Preferences' }).click()
  await page.getByLabel('Allergies or exclusions').fill('dairy')
  await page.getByRole('button', { name: 'Find my dinner' }).click()
  await expect(page.getByText('No matching dinner yet')).toBeVisible()
  await page.getByLabel('Allergies or exclusions').fill('')
  await expect(page.getByText('No matching dinner yet')).toHaveCount(0)
  await page.getByRole('button', { name: 'Find my dinner' }).click()
  await expect(page.getByRole('heading', { name: 'Spinach & cheddar omelette' })).toBeVisible()
})

test('uncertain photo counts do not turn into confirmed stock', async ({ page }) => {
  await page.route('**/api/scan/demo', (r) =>
    r.fulfill({
      json: {
        ingredients: [
          { name: 'tofu', confidence: 0.4, estimate: '500 g' },
          { name: 'broccoli', confidence: 0.9, estimate: '500 g' },
        ],
      },
    }),
  )
  await page.goto('/start')
  await page.getByRole('button', { name: 'Scan ingredients' }).click()
  await page
    .getByLabel('Upload ingredients')
    .setInputFiles({ name: 'fixture.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('fixture') })
  await expect(page.getByText('Check name · about 500 g')).toBeVisible()
  await page.getByLabel('Maximum time').selectOption('30')
  await page.getByRole('button', { name: 'Find my dinner' }).click()
  await expect(page.getByText('Check available quantity')).toBeVisible()
  await expect(page.getByRole('heading', { name: /Tofu .*broccoli skillet/ })).toBeVisible()
  await expect(page.getByText('Check amount', { exact: true })).toHaveCount(2)
})

test('ingredient portions remain visible through a no-cook family dinner', async ({ page }) => {
  await page.goto('/start')
  await page
    .getByLabel('What’s in your kitchen?')
    .fill('2 cups canned black beans, 1 avocado, 2 tomatoes. For 2 people.')
  await page.getByRole('button', { name: 'Review ingredients' }).click()
  await page.getByRole('button', { name: 'Preferences' }).click()
  await page.getByLabel('Kitchen equipment').selectOption('none')
  await page.getByRole('button', { name: 'Find my dinner' }).click()
  await expect(page.getByText('Ready to cook', { exact: true })).toBeVisible()
  await page.getByLabel('Portion for plate 1').selectOption('0.75')
  await page.getByText('Ingredient shares by plate').click()
  await expect(page.getByText(/0.75 cup canned black beans/)).toBeVisible()
  await page.getByRole('button', { name: 'Cook this' }).click()
  await expect(page.getByText(/Step 1 of/)).toBeVisible()
})

test('failed sign-in request can retry without a false success', async ({ page }) => {
  await page.route('**/api/auth/otp', (r) => r.fulfill({ status: 503, json: {} }))
  await page.goto('/login')
  await page.getByLabel('Email address').fill('test@example.invalid')
  await page.getByRole('button', { name: 'Send magic link' }).click()
  await expect(page.getByText(/couldn’t request a link/)).toBeVisible()
  await expect(page.getByText('Check your email', { exact: true })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Send magic link' })).toBeEnabled()
})

test('sample ingredients are keyboard editable and fit narrow screens and tablets', async ({ page }) => {
  await page.goto('/')
  const sample = page.getByRole('button', { name: /Try with sample ingredients/ })
  await sample.focus()
  await page.keyboard.press('Enter')
  const edit = page.locator('button[aria-describedby*="-edit-"]').first()
  await expect(edit).toHaveAccessibleDescription(/Edit ingredient/)
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 820 })
    await expect(edit).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  }
  await edit.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('input:focus')).toHaveCount(1)
})
