import { expect, test } from '@playwright/test'

for (const [path, target] of [
  ['/signup?next=/checkout', '/#iphone'],
  ['/tonight', '/#iphone'],
  ['/pricing', '/#plans'],
  ['/checkout', '/#plans'],
  ['/guides', '/blog'],
  ['/support', '/contact'],
]) {
  test('HTTP marketing redirect ' + path, async ({ request, baseURL }) => {
    const response = await request.get(path, { maxRedirects: 0 })
    expect(response.status()).toBe(307)
    expect(new URL(response.headers().location, baseURL).href).toBe(new URL(target, baseURL).href)
  })
}

test('HTTP public pages deny framing and MIME sniffing', async ({ request }) => {
  for (const path of ['/', '/blog', '/privacy']) {
    const response = await request.get(path)
    expect(response.status()).toBe(200)
    expect(response.headers()['content-security-policy']).toContain("frame-ancestors 'none'")
    expect(response.headers()['x-content-type-options']).toBe('nosniff')
    expect(response.headers()['x-frame-options']).toBe('DENY')
  }
})

test('HTTP retired billing endpoints reject purchases and cross-origin calls', async ({ request }) => {
  for (const path of ['/api/stripe/checkout', '/api/paywall/start-trial']) {
    const closed = await request.post(path)
    // next start fails closed before dispatch in CI without Redis.
    // scripts/check-marketing.cjs also checks both handlers directly.
    if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
      expect(closed.status()).toBe(410)
      expect(closed.headers()['cache-control']).toContain('no-store')
    } else {
      expect(closed.status()).toBe(429)
      expect(closed.headers()['retry-after']).toBe('60')
    }
    const blocked = await request.post(path, { headers: { Origin: 'https://example.org' } })
    expect(blocked.status()).toBe(403)
  }
})

test('HTTP tour supports seeking, captions and audio fallback', async ({ request }) => {
  for (const path of ['/tour/quick.mp4', '/tour/tonight.mp4', '/tour/voice.m4a']) {
    const response = await request.get(path, { headers: { Range: 'bytes=0-1023' } })
    expect(response.status()).toBe(206)
    expect((await response.body()).length).toBe(1024)
  }
  expect(await (await request.get('/tour/guide.vtt')).text()).toMatch(/^WEBVTT/)
})

test('keyboard skip link and reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#main-content$/)
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
})

test('plans explain Apple subscriptions with no web checkout', async ({ page }) => {
  await page.goto('/')
  await page.getByText('Compare Free and Premium').click()
  await expect(page).toHaveURL(/#plans$/)
  const plans = page.locator('#plans')
  await expect(plans.getByRole('heading', { level: 3 })).toHaveText(['Free', 'Premium'])
  await expect(plans).toContainText('Manage or cancel through Apple')
  await expect(plans.locator('form, a[href*="checkout"], button')).toHaveCount(0)
  if (await plans.locator('a[href="#how-it-works"]').count()) {
    await expect(plans).not.toContainText(/\$|7 days/)
  }
})

test('blog leads to a canonical article', async ({ page }) => {
  await page.goto('/')
  const menu = page.locator('nav summary')
  if (await menu.isVisible()) await menu.click()
  await page.getByRole('navigation', { name: 'Main' }).locator('a[href="/blog"]:visible').click()
  await expect(page).toHaveURL(/\/blog$/)
  await page.locator('main a[href^="/blog/"]:not([href*="/category/"])').first().click()
  await expect(page.locator('article')).toBeVisible()
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    new RegExp(new URL(page.url()).pathname + '$'),
  )
})

test('optional analytics starts off and can be revoked', async ({ page }) => {
  await page.goto('/cookie-policy')
  await page.getByRole('button', { name: 'Allow optional analytics' }).click()
  await page.getByRole('button', { name: 'Turn off analytics' }).click()
  await expect(page.getByRole('button', { name: 'Allow optional analytics' })).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('mealease-analytics'))).toBe('no')
})
