import test from 'node:test'
import assert from 'node:assert/strict'
import { renderToStaticMarkup } from 'react-dom/server'
import { marketingDestination } from '@/lib/site-routes'
import { allowed } from '@/app/measure'

async function publicPage(slug: string) {
  assert.equal(marketingDestination('/' + slug), null)
  const route = await import('../app/' + slug + '/page')
  assert.equal(route.metadata.alternates.canonical, 'https://www.mealeaseai.com/' + slug)
  const html = renderToStaticMarkup(route.default())
  const main = html.match(/<main\b[^>]*id="main-content"[^>]*>([\s\S]*?)<\/main>/)?.[1]
  assert.ok(main, slug)
  assert.equal(main.match(/<h1\b/g)?.length, 1)
  assert.doesNotMatch(main, /<form|href="\/(?:login|signup|checkout)|Build [45]\b|contact form/i)
  return main.replace(/\s+/g, ' ')
}

test('support and policy pages are readable without a website account', async () => {
  for (const slug of ['contact', 'privacy', 'terms']) {
    const main = await publicPage(slug)
    assert.match(main, /href="\/account-deletion"/)
    const links = [...main.matchAll(/href="(mailto:[^"]+)"/g)]
    assert.ok(links.length > 0)
    assert.match(main, />\s*hello@mealeaseai\.com\s*</)
    for (const [, href] of links) {
      const link = new URL(href)
      assert.equal(link.pathname, 'hello@mealeaseai.com')
      assert.deepEqual([...link.searchParams.keys()], ['subject'])
      assert.match(link.searchParams.get('subject') ?? '', new RegExp('^MealEase ' +
        (slug === 'contact' ? 'support' : slug) + '.* question$', 'i'))
    }
  }
  const privacy = await publicPage('privacy')
  for (const phrase of ['on your iPhone', 'temporary image', 'Guest entries', 'shared household',
    'OpenAI', 'Anthropic', 'Apple billing', 'RevenueCat', 'approximate country', 'Supabase',
    'Render', 'allergies', 'PostHog', 'network information', 'href="/cookie-policy"']) {
    assert.ok(privacy.includes(phrase), phrase)
  }
  const terms = await publicPage('terms')
  assert.match(terms, /https:\/\/reportaproblem\.apple\.com\//)
  assert.match(terms, /renew automatically/)
  assert.match(terms, /allergen cross-contact/)
})

test('deletion offers a usable fallback and describes ownership and billing separately', async () => {
  const page = await publicPage('account-deletion')
  assert.match(page, /mailto:hello@mealeaseai\.com\?subject=Delete%20my%20MealEase%20account/)
  for (const phrase of ['Profile → Account → Delete account', 'shared household',
    'same Apple Account', 'does not cancel Apple billing', 'Guest entries',
    'another address', 'wait for confirmation', 'https://support.apple.com/en-us/118428']) {
    assert.ok(page.includes(phrase), phrase)
  }
})

test('analytics defaults off, handles denied storage, and respects browser vetoes', async () => {
  assert.match(await publicPage('cookie-policy'), /Allow optional analytics/)
  const nav = { doNotTrack: '0', globalPrivacyControl: false }
  let choice: string | null = null
  const keys = ['navigator', 'localStorage']
  const previous = keys.map(key => Object.getOwnPropertyDescriptor(globalThis, key))
  try {
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: nav })
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true, value: { getItem: () => choice },
    })
    assert.equal(allowed(), false)
    choice = 'yes'
    assert.equal(allowed(), true)
    nav.globalPrivacyControl = true
    assert.equal(allowed(), false)
    nav.globalPrivacyControl = false
    nav.doNotTrack = '1'
    assert.equal(allowed(), false)
    nav.doNotTrack = '0'
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get() { throw new Error('Storage blocked') },
    })
    assert.equal(allowed(), false)
  } finally {
    keys.forEach((key, i) => {
      const descriptor = previous[i]
      if (descriptor) Object.defineProperty(globalThis, key, descriptor)
      else Reflect.deleteProperty(globalThis, key)
    })
  }
})
