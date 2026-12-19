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
    await expect(hero.locator('button[aria-pressed=true]')).toHaveText(pair)
    await expect(hero.locator('[aria-live] h2')).toHaveText(title)
    await expect(hero.locator('img')).toHaveAttribute('src', new RegExp(image+'[.]webp'))
    await expect.poll(() => hero.locator('img').evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  })
}

test('advance through all eight dinner stages and restart', async ({ page }) => {
  await page.goto('/#how-it-works')
  const demo = page.locator('#how-it-works')
  for (const stage of ['Kitchen','Family','Today','Ingredients','Portions','Cooking','Feedback','Leftovers']) {
    await expect(demo.locator('button[aria-pressed=true]')).toHaveText(stage)
    await demo.getByRole('button', {name: /^(Next|Restart tour)/}).click()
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
  await expect(page.getByText('Listen to audio')).toHaveAttribute('href','/tour/voice.m4a')
})

test('narrow layout keeps the meal and controls within the screen', async ({ page }) => {
  await page.setViewportSize({width:320,height:640})
  await page.goto('/')
  await expect(page.locator('#iphone img')).toBeInViewport()
  for (const el of await page.locator('nav a:visible, #iphone button, #how-it-works button, #plans a').all()) {
    const box = await el.boundingBox()
    expect(box).not.toBeNull()
    expect(box!.x).toBeGreaterThanOrEqual(0)
    expect(box!.x + box!.width).toBeLessThanOrEqual(321)
  }
})
