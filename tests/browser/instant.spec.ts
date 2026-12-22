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
    await expect(hero.locator('#try img')).toHaveAttribute('src', new RegExp(image + '[.]webp'))
    await expect
      .poll(() => hero.locator('#try img').evaluate((el) => (el as HTMLImageElement).naturalWidth))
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
  await expect(page.locator('.hero-stage img')).toBeInViewport()
  for (const el of await page
    .locator('nav a:visible:not([href="#main-content"]), #iphone button:visible, #how-it-works button, #plans a')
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
  await page.getByRole('button', { name: 'Try a $7.99 example' }).click()
  await expect(estimate).toContainText('more spent per month')
  await expect(estimate).toContainText('$95.88')
  await page.getByLabel('Takeout dinners replaced per month').press('ArrowRight')
  await expect(estimate).toContainText('$10.01')
  await page.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect(estimate).toContainText('$54')
})

test('household demo keeps choices for lunch and the next dinner', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Try the family plate example' }).click()
  const demo = page.locator('#household')
  await demo.getByText('See Tuesday’s lunch').click()
  await expect(demo.locator('h3')).toHaveText('Cucumber rice bowls')
  await demo.getByText('See Wednesday’s dinner').click()
  await expect(demo).toContainText('dipping bowl')
  await demo.getByText('Change Monday’s choices').click()
  await demo.getByText('On both bowls').click()
  await demo.getByRole('checkbox').uncheck()
  await demo.getByText('See Tuesday’s lunch').click()
  await expect(demo.locator('h3')).toHaveText('Lemony pea pasta')
  await demo.getByText('See Wednesday’s dinner').click()
  await expect(demo).toContainText('over both sets of tacos')
})
test('sample kitchen includes the hero, shows the extra ingredients and stays local', async ({
  page,
}) => {
  await page.goto('/#try')
  const search = page.getByLabel('Ingredients you have')
  await search.fill('chicken and rice')
  await search.press('Enter')
  await expect(page.locator('#try h3')).toHaveText('Lemon chicken bowls')
  await expect(page.locator('#try [role=group] button')).toHaveCount(12)
  await expect(page.locator('#try [aria-live]')).toContainText('Also needed for this idea — lemon')
  await expect(page).toHaveURL(/\/#try$/)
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
    await expect(page.locator('main a[href^="mailto:"]')).toHaveAttribute('href', /hello@mealeaseai.com/)
  }
})

test('weekly preview changes only Tuesday and deduplicates groceries', async ({page}) => {
  await page.goto('/#week')
  const week = page.locator('#week')
  for (const days of [3, 5, 7]) {
    await week.getByRole('button', {name: days + ' days'}).click()
    await expect(week.locator('li')).toHaveCount(days)
    const list = week.locator('.week-basket p').first()
    const before = await list.innerText()
    await week.getByRole('button', {name: 'Swap Tuesday dinner'}).click()
    await expect(list).not.toContainText('Penne')
    expect((await list.innerText()).split('Tortillas')).toHaveLength(2)
    await expect(week.locator('li').nth(2)).toContainText('Black bean tacos')
    await week.getByRole('button', {name: 'Undo Tuesday swap'}).click()
    await expect(list).toHaveText(before)
  }
})
