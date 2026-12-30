import { test, expect } from '@playwright/test'

test('keyboard tabs, hash links and enlarged views restore focus', async ({ page }) => {
  await page.goto('/')
  const detail = page.locator('.detail')
  await detail.press('Enter')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(detail).toBeFocused()
  const selected = page.getByRole('tab', { selected: true })
  for (const [key, label] of [
    ['End', 'Leftovers'],
    ['Home', 'Kitchen'],
    ['ArrowLeft', 'Leftovers'],
    ['ArrowRight', 'Kitchen'],
  ]) {
    await selected.press(key)
    await expect(selected).toHaveText(label)
    await expect(selected).toBeFocused()
    await expect(page.getByRole('tabpanel')).toHaveAccessibleName(label)
  }
  await page.locator('footer a[href="/#week"]').click()
  await expect(selected).toHaveText('Week')
  await page.locator('#household a').click()
  await expect(selected).toHaveText('Plates')
  await expect(page).toHaveURL(/#portions$/)
  await page.locator('.device').press('Enter')
  await expect(page.getByRole('button', { name: 'Close enlarged screen' })).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('dialog').locator('img')).toHaveJSProperty(
    'src',
    new URL('/w2/feedback.webp', page.url()).href,
  )
  await page.keyboard.press('Escape')
  await expect(page.locator('.device')).toBeFocused()
})

test('no initial video or QR, then pause, seek, captions, mute and fullscreen', async ({
  page,
}) => {
  const files: string[] = []
  page.on('request', (r) => {
    if (/(?:tour|dinner(?:-mobile)?)\.mp4|poster(?:-720)?\.webp|iphone\.png/.test(r.url())) files.push(r.url())
  })
  await page.goto('/', { waitUntil: 'networkidle' })
  expect(files).toEqual([])
  await expect(page.locator('footer [data-placement=footer]')).toHaveCount(0)
  const play = page.locator('.me-film')
  await play.press('Enter')
  const v = page.locator('#watch video')
  await expect.poll(() => v.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(0)
  await v.evaluate((el: HTMLVideoElement) => {
    el.pause()
    el.muted = true
    el.currentTime = 1
    el.textTracks[0].mode = 'showing'
  })
  await expect
    .poll(() =>
      v.evaluate((el: HTMLVideoElement) => [
        el.paused,
        el.muted,
        el.currentTime,
        el.textTracks[0].activeCues?.length,
      ]),
    )
    .toEqual([true, true, 1, 1])
  await v.evaluate((el) => el.requestFullscreen())
  expect(await page.evaluate(() => document.fullscreenElement?.tagName)).toBe('VIDEO')
  await page.evaluate(() => document.exitFullscreen())
  await page.keyboard.press('Escape')
  await expect(play).toBeFocused()
  await expect(v).toHaveJSProperty('paused', true)
})

test('missing photos keep meaningful text and usable controls', async ({ page }) => {
  await page.route('**/*.webp', (r) => r.abort())
  await page.goto('/')
  await expect(page.locator('.photo-fallback')).toContainText('penne for four')
  await page.locator('#features').scrollIntoViewIfNeeded()
  await expect(page.locator('.screen-figure')).toContainText('Image unavailable')
  await page.locator('#week').click()
  await expect(page.getByRole('tabpanel')).toContainText('Weekly plan')
})

test('public build allows indexing and excludes prelaunch download assets', async ({ request }) => {
  for (const path of ['/', '/blog', '/privacy', '/sitemap.xml', '/robots.txt']) {
    const response = await request.get(path)
    expect(response.status()).toBe(200)
    expect(response.headers()['x-robots-tag'] || '').not.toMatch(/noindex|nofollow/i)
  }
  for (const path of ['/w1/iphone.png', '/w1/app-store.svg']) {
    expect((await request.get(path)).status()).toBe(404)
    const optimized = await request.get(
      '/_next/image?url=' + encodeURIComponent(path) + '&w=128&q=75',
    )
    expect(optimized.status()).toBeGreaterThanOrEqual(400)
  }
})

test('one responsive dinner preview, then full detail and offscreen photos on demand', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const files: string[] = []
  page.on('request', (request) => {
    if (request.resourceType() === 'image') files.push(new URL(request.url()).pathname)
  })
  await page.goto('/', { waitUntil: 'networkidle' })
  expect(files.filter((f) => f.startsWith('/w2/tonight'))).toHaveLength(1)
  expect(files.some((f) => /kitchen|founders/.test(f))).toBe(false)
  await expect(page.locator('.detail img')).toHaveJSProperty(
    'currentSrc',
    new URL('/w2/tonight-256.webp', page.url()).href,
  )
  await page.locator('.detail').click()
  await page
    .getByRole('dialog')
    .locator('img')
    .evaluate((el: HTMLImageElement) => el.decode())
  expect(files).toContain('/w2/tonight.webp')
  await page.keyboard.press('Escape')
  for (const selector of ['.device', '#story']) {
    await page.locator(selector).scrollIntoViewIfNeeded()
    await page.locator(selector + ' img').evaluate((el: HTMLImageElement) => el.decode())
  }
})

test('failure of a full-size image keeps the working thumbnail and focus', async ({ page }) => {
  await page.route(/\/(w2\/tonight|w1\/kitchen)\.webp$/, (route) => route.abort())
  await page.goto('/')
  for (const [selector, file] of [
    ['.detail', '/w2/tonight-256.webp'],
    ['.device', '/w1/kitchen-240.webp'],
  ]) {
    const opener = page.locator(selector)
    await opener.scrollIntoViewIfNeeded()
    await expect(opener.locator('img')).toHaveJSProperty(
      'currentSrc',
      new URL(file, page.url()).href,
    )
    await opener.click()
    await expect(page.getByRole('dialog').getByRole('status')).toContainText(
      'Larger image unavailable',
    )
    await page.keyboard.press('Escape')
    await expect(opener).toBeFocused()
    await opener.locator('img').evaluate((el: HTMLImageElement) => el.decode())
  }
})
