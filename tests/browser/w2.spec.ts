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
    if (/tour\.mp4|poster\.webp|iphone\.png/.test(r.url())) files.push(r.url())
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
    el.currentTime = 8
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
    .toEqual([true, true, 8, 1])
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
    const optimized = await request.get('/_next/image?url=' + encodeURIComponent(path) + '&w=128&q=75')
    expect(optimized.status()).toBeGreaterThanOrEqual(400)
  }
})
