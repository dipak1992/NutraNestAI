import { expect, test } from '@playwright/test'

test('one family dinner illustrates four plates without submitting data', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#how-it-works [role=tab]')).toHaveCount(6)
  const plates = page.locator('#household')
  const buttons = plates.getByRole('button')
  await expect(buttons).toHaveCount(4)
  for (let i = 0; i < 4; i++) {
    await expect(buttons.nth(i)).toContainText(
      ['1 serving', '¾ serving', '1¼ servings', '1 serving'][i],
    )
    await buttons.nth(i).click()
    await expect(plates.locator('[aria-pressed=true]')).toHaveCount(1)
    await expect(plates.locator('[aria-live]')).toContainText('Plate ' + (i + 1) + ' of 4')
  }
  await expect(page.locator('main input:not([type=range])')).toHaveCount(0)
})

test('support uses email without a database submission', async ({ page }) => {
  await page.goto('/contact')
  await expect(page.locator('main form')).toHaveCount(0)
  await expect(page.locator('main a[href="mailto:hello@mealeaseai.com?subject=MealEase%20support%20question"]')).toBeVisible()
})

test('narrow layout keeps the meal and controls within the screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/')
  await expect(page.locator('.family-photo .detail .dish')).toBeInViewport()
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
  await page.getByRole('button', { name: /Watch the 28-second tour/ }).click()
  const modal = page.getByRole('dialog', { name: 'MealEase in 28 seconds' })
  await expect(modal).toBeVisible()
  const video = modal.locator('video')
  const portrait = await page.evaluate(() => innerHeight >= innerWidth)
  await expect(video).toHaveAttribute('src', portrait ? '/w1/dinner-mobile.mp4' : '/w1/dinner.mp4')
  await expect(video.locator('track[default]')).toHaveCount(0)
  await expect(video).toHaveJSProperty('muted', false)
  await modal.getByRole('button', { name: 'Mute music', exact: true }).click()
  await expect(video).toHaveJSProperty('muted', true)
  await modal.getByRole('button', { name: 'Unmute music' }).click()
  await expect(video).toHaveJSProperty('muted', false)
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
  await page.getByText('See how a swap changes the list').click()
  const week = page.locator('#sample-week')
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

test('family proof is display-only and links to attributed content', async ({ page }) => {
  await page.goto('/')
  const badge = page.locator('.family-badge')
  const href = await badge.getAttribute('href')
  expect(['#story', '#reviews']).toContain(href)
  await badge.click()
  await expect(page.locator(href || '#story')).toBeVisible()
  await expect(page.locator('#story')).toContainText('Dipak & Suprabha · MealEase co-founders')
  await expect(
    page.locator(
      'main input[type=radio], #reviews button, #reviews form, #reviews a[href^="mailto:"]',
    ),
  ).toHaveCount(0)
  if (href === '#story') await expect(page.locator('#reviews')).toHaveCount(0)
})
