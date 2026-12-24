import { expect, test } from '@playwright/test'

test('one family dinner illustrates four plates without submitting data', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#how-it-works li')).toHaveCount(3)
  const plates = page.locator('#household')
  const buttons = plates.getByRole('button')
  await expect(buttons).toHaveCount(4)
  for (let i = 0; i < 4; i++) {
    await buttons.nth(i).click()
    await expect(plates.locator('[aria-pressed=true]')).toHaveCount(1)
    await expect(plates.locator('[aria-live]')).toContainText('Plate ' + (i + 1) + ' of 4')
  }
  await expect(page.locator('main input:not([type=radio])')).toHaveCount(0)
})

test('support uses email without a database submission', async ({ page }) => {
  await page.goto('/contact')
  await expect(page.locator('main form')).toHaveCount(0)
  await expect(page.locator('main a[href="mailto:hello@mealeaseai.com"]')).toBeVisible()
})

test('narrow layout keeps the meal and controls within the screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/')
  await expect(page.locator('.family-photo img')).toBeInViewport()
  for (const el of await page
    .locator(
      'nav a:visible:not([href="#main-content"]), #iphone button:visible, #household button, #plans a',
    )
    .all()) {
    const box = await el.boundingBox()
    expect(box).not.toBeNull()
    expect(box!.x).toBeGreaterThanOrEqual(0)
    expect(box!.x + box!.width).toBeLessThanOrEqual(321)
  }
})

test('short film opens on demand and closes with Escape', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Watch the tour · 18 sec/ }).click()
  const modal = page.getByRole('dialog', { name: 'MealEase in 18 seconds' })
  await expect(modal).toBeVisible()
  await expect(modal.locator('video')).toHaveAttribute('src', '/tour/quick.mp4')
  await page.keyboard.press('Escape')
  await expect(modal).toBeHidden()
})

test('support and privacy lead to account deletion instructions', async ({ page }) => {
  for (const path of ['/support', '/privacy', '/terms']) {
    await page.goto(path)
    await page.locator('main a[href="/account-deletion"]').first().click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Delete your MealEase account')
    await expect(page.locator('main a[href^="mailto:"]')).toHaveAttribute(
      'href',
      /hello@mealeaseai.com/,
    )
  }
})

test('weekly preview changes only Tuesday and deduplicates groceries', async ({ page }) => {
  await page.goto('/#week')
  const week = page.locator('#week')
  for (const days of [3, 5, 7]) {
    await week.getByRole('button', { name: days + ' days' }).click()
    await expect(week.locator('li')).toHaveCount(days)
    const list = week.locator('.week-basket p').first()
    const before = await list.innerText()
    await week.getByRole('button', { name: 'Swap Tuesday dinner' }).click()
    await expect(list).not.toContainText('Penne')
    expect((await list.innerText()).split('Tortillas')).toHaveLength(2)
    await expect(week.locator('li').nth(2)).toContainText('Black bean tacos')
    await week.getByRole('button', { name: 'Undo Tuesday swap' }).click()
    await expect(list).toHaveText(before)
  }
})

test('reviews attribute the founder quote and let testers prepare their own private email', async ({
  page,
}) => {
  await page.goto('/')
  await page.locator('.family-badge').click()
  await expect(page).toHaveURL(/#reviews$/)
  const reviews = page.locator('#reviews')
  await expect(reviews.locator('.founder-quote figcaption')).toContainText('co-founders')
  await expect(reviews.locator('input:checked')).toHaveCount(0)
  for (const n of [4, 2]) {
    await reviews
      .locator('label')
      .nth(n - 1)
      .click()
    const href = await reviews.locator('a[href^="mailto:"]').getAttribute('href')
    expect(decodeURIComponent(href || '')).toContain('My rating for MealEase: ' + n + '/5')
  }
})
