import { expect, test } from '@playwright/test'

for (const [pair, title, image] of [
  ['Spinach + garlic', 'Garlic greens for toast', 'pan'],
  ['Eggs + garlic', 'Spinach egg skillet', 'skillet'],
  ['Eggs + spinach', 'Garlic spinach egg folds', 'dish'],
]) {
  test('dinner preview for ' + pair, async ({ page }) => {
    await page.goto('/')
    const hero = page.locator('#iphone')
    await hero.getByRole('button', { name: pair }).click()
    await expect(hero.locator('[role=group] button[aria-pressed=true]')).toHaveText(pair)
    await expect(hero.locator('[aria-live] h3')).toHaveText(title)
    await expect(hero.locator('img')).toHaveAttribute('src', new RegExp(image + '[.]webp'))
    await expect
      .poll(() => hero.locator('img').evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0)
  })
}

test('advance through all eight dinner stages and restart', async ({ page }) => {
  await page.goto('/#how-it-works')
  const demo = page.locator('#how-it-works')
  for (const stage of [
    'Kitchen',
    'Family',
    'Today',
    'Ingredients',
    'Portions',
    'Cooking',
    'Feedback',
    'Leftovers',
  ]) {
    await expect(demo.locator('button[aria-pressed=true]')).toHaveText(stage)
    await demo.getByRole('button', { name: /^(Next|Restart tour)/ }).click()
  }
  await expect(demo.locator('h2')).toHaveText('See what you have')
})

test('tour loads on demand with captions and transcript', async ({ page }) => {
  await page.goto('/')
  const video = page.locator('#watch video')
  await expect(video).toHaveAttribute('preload', 'none')
  await expect(video.locator('track[default]')).toHaveAttribute('kind', 'captions')
  await page.getByText('Read the video transcript').click()
  await expect(page.locator('#watch ol')).toBeVisible()
  await expect(page.getByText('Listen to audio')).toHaveAttribute('href', '/tour/voice.m4a')
})

test('narrow layout keeps the meal and controls within the screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/')
  await expect(page.locator('#iphone img')).toBeInViewport()
  for (const el of await page
    .locator('nav a:visible, #iphone button, #how-it-works button, #plans a')
    .all()) {
    const box = await el.boundingBox()
    expect(box).not.toBeNull()
    expect(box!.x).toBeGreaterThanOrEqual(0)
    expect(box!.x + box!.width).toBeLessThanOrEqual(321)
  }
})

test('typed ingredients show missing food, plates and an idea for lunch', async ({ page }) => {
  await page.goto('/#try')
  const input = page.getByLabel('Ingredients you have')
  const result = page.locator('#try [aria-live]')
  await input.fill('penne, peas')
  await input.press('Enter')
  await expect(result).toContainText('Lemony pea pasta')
  await expect(result).toContainText('Also needed for this idea — lemon')
  await result.getByRole('button', { name: 'Tomorrow’s lunch' }).click()
  await expect(result).toContainText('pasta salad')
  await input.fill('egg, tomatoes, onion')
  await input.press('Enter')
  await expect(result).toContainText('You listed all three main ingredients')
  await expect(result).toContainText('Season the tomato base')
  await input.fill('oranges')
  await input.press('Enter')
  await expect(result).toContainText('No match')
})
test('savings show a net cost, break-even and reset', async ({ page }) => {
  await page.goto('/#savings')
  const estimate = page.locator('#savings [aria-live]')
  await expect(estimate).toContainText('$54')
  await expect(estimate).toContainText('$648')
  await page.getByLabel('Takeout dinners replaced per month').press('Home')
  await expect(estimate).toContainText('$0')
  await page.getByLabel('Monthly app cost, if any').press('ArrowRight')
  await expect(estimate).toContainText('more spent per month')
  await expect(estimate).toContainText('$12')
  await page.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect(estimate).toContainText('$54')
})
