import { test, expect } from '@playwright/test'
import { release } from '../../app/ios-link'
test('public brand, navigation, availability, metadata and service isolation', async ({
  page,
  request,
}) => {
  const network: string[] = []
  page.on('request', (r) => network.push(r.url()))
  await page.goto('/')
  await expect(page.locator('nav[aria-label=Main] img').first()).toHaveAttribute(
    'src',
    '/icons/icon-192.png',
  )
  expect(await page.locator('h1').count()).toBe(1)
  await expect(page.locator('link[rel=canonical]')).toHaveJSProperty(
    'href',
    'https://www.mealeaseai.com/',
  )
  const html = await page.content()
  expect(html).not.toMatch(/TEST FIXTURE ONLY|AggregateRating|QA TEST QUOTE/)
  expect(
    await page
      .locator('a[href^="/signup"],a[href^="/login"],a[href*="checkout"],form[action]')
      .count(),
  ).toBe(0)
  const schemas = await page.locator('script[type="application/ld+json"]').allTextContents()
  expect(schemas.map((x) => JSON.parse(x))).toHaveLength(2)
  expect(schemas.join('')).toContain('MobileApplication')
  const nav = page.getByRole('navigation', { name: 'Main' })
  const menu = nav.locator('summary')
  if (await menu.isVisible()) {
    await menu.click()
    await expect(nav.locator('details')).toHaveAttribute('open', '')
    await page.keyboard.press('Escape')
    await expect(menu).toBeFocused()
    await menu.click()
  }
  for (const href of ['/#how-it-works', '/#household', '/#plans', '/blog', '/contact']) {
    await expect(nav.locator('a[href="' + href + '"]:visible')).toBeVisible()
    if (href.includes('#')) await expect(page.locator(href.slice(1))).toHaveCount(1)
  }
  if (await menu.isVisible()) await menu.click()
  if (!release.url) {
    await expect(page.locator('a[href^="https://apps.apple.com"]')).toHaveCount(0)
    await page.locator('#iphone a[data-placement=hero]').click()
    await expect(page).toHaveURL(/#how-it-works$/)
  } else {
    await expect(page.locator('#iphone a[data-placement=hero]')).toHaveAttribute(
      'href',
      /^https:\/\/apps\.apple\.com\//,
    )
  }
  expect(network.filter((x) => /supabase|posthog|\/api\/|\/ingest\//.test(x))).toEqual([])
  for (const path of [
    '/api/generate-plan',
    '/api/contact',
    '/api/auth/oauth',
    '/api/stripe/checkout',
    '/api/scan/fridge',
    '/api/cron/sunday-plan',
    '/auth/callback',
    '/settings',
  ]) {
    expect((await request.get(path)).status()).toBe(410)
    expect((await request.post(path)).status()).toBe(410)
  }
})
test('ingredient pairs, walkthrough keyboard and estimated costs', async ({ page }) => {
  await page.goto('/')
  await page.locator('.lesson summary').click()
  await page.locator('.kitchen-example').getByRole('button', { name: 'Eggs' }).click()
  await page.locator('.kitchen-example').getByRole('button', { name: 'Cooked rice' }).click()
  await expect(page.locator('.idea')).toContainText('Egg fried rice')
  const gallery = page.locator('#features')
  const next = gallery.getByRole('button', { name: 'Next screen' })
  await next.click()
  await expect(gallery.locator('.walk-caption h3')).toHaveText('Receipts')
  await next.press('ArrowLeft')
  await expect(gallery.locator('.walk-caption h3')).toHaveText('Kitchen')
  await gallery.locator('.device').click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(gallery.locator('.device')).toBeFocused()
  const sliders = page.getByRole('slider')
  await expect(sliders).toHaveCount(4)
  for (const [i, n] of [40, 20, 4, 5.25].entries()) await sliders.nth(i).fill(String(n))
  await expect(page.locator('.me-total')).toContainText('$74.75')
  await expect(page.locator('.me-total')).toContainText('$897')
  await sliders.nth(2).fill('0')
  await expect(page.locator('.me-total')).toContainText('more spent')
  await page.getByRole('button', { name: 'Reset' }).click()
  await expect(page.locator('.me-total')).toContainText('$54')
})
test('the product film decodes, advances and ends with captions', async ({ page }) => {
  test.setTimeout(60000)
  await page.goto('/')
  await page.locator('#watch button').first().click()
  const movie = page.locator('#watch video')
  await expect
    .poll(() => movie.evaluate((el: HTMLVideoElement) => el.currentTime))
    .toBeGreaterThan(0.2)
  const portrait = await page.evaluate(() => innerHeight >= innerWidth)
  expect(await movie.evaluate((el: HTMLVideoElement) => [el.videoWidth, el.videoHeight]))
    .toEqual(portrait ? [1080, 1920] : [1280, 720])
  expect(await movie.evaluate((el: HTMLVideoElement) => el.textTracks[0].mode)).toBe('disabled')
  await movie.evaluate((el: HTMLVideoElement) => {
    el.textTracks[0].mode = 'showing'
  })
  await expect
    .poll(() => movie.evaluate((el: HTMLVideoElement) => el.textTracks[0]?.cues?.length))
    .toBe(1)
  // Let the whole film play. A seek near the end can skip most of the frames.
  await expect
    .poll(() => movie.evaluate((el: HTMLVideoElement) => el.ended), {
      timeout: 42000,
    })
    .toBe(true)
  expect(await movie.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeCloseTo(28, 1)
  await movie.evaluate((el: HTMLVideoElement) => {
    el.currentTime = 1
  })
  await expect
    .poll(() => movie.evaluate((el: HTMLVideoElement) => el.textTracks[0].activeCues?.length))
    .toBe(1)
})

test('unknown URLs return a useful 404 and press artwork is available', async ({ request }) => {
  const missing = await request.get('/unknown-page-w1')
  expect(missing.status()).toBe(404)
  expect(await missing.text()).toContain('href="/contact"')
  for (const asset of [
    '/press/mealease.png',
    '/press/mealease-logo-color.svg',
    '/favicon.ico',
    '/opengraph-image',
    '/twitter-image',
  ]) {
    const response = await request.get(asset)
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('image/png')
  }
})

test('walkthrough shows thirteen real, decodable frames and supports swipe', async ({ page }) => {
  await page.goto('/#features')
  const preview = page.locator('#features .device img')
  const region = page.locator('#features')
  await expect(preview).toHaveJSProperty('src', new URL('/w1/kitchen.webp', page.url()).href)
  await region.dispatchEvent('touchstart', {
    touches: [{ identifier: 0, clientX: 260, clientY: 170 }],
  })
  await region.dispatchEvent('touchend', {
    changedTouches: [{ identifier: 0, clientX: 70, clientY: 180 }],
  })
  await expect(preview).toHaveJSProperty('src', new URL('/w1/receipt.webp', page.url()).href)
  const files = new Set()
  for (let i = 0; i < 13; i++) {
    await preview.evaluate((el: HTMLImageElement) => el.decode())
    files.add(await preview.evaluate((el: HTMLImageElement) => el.src))
    await region.getByRole('button', { name: 'Next screen' }).click()
  }
  expect(files.size).toBe(13)
  await expect(preview).toHaveJSProperty('src', new URL('/w1/receipt.webp', page.url()).href)
})
